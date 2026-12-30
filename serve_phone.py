#!/usr/bin/env python3
"""Read-only, same-LAN delivery of one self-contained course page. No packages."""
import ipaddress
import pathlib
import secrets
import subprocess
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HTML = pathlib.Path(__file__).with_name("Puhutaan-v2.5.0.html")
PORT = 8787
PRIVATE = tuple(map(ipaddress.ip_network, ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"]))


def private(address):
    return any(address in net for net in PRIVATE)


def mac_address():
    # Query local interfaces only. No external test requests.
    for device in ["en0", "en1", "en2", "en3", "en4", "en5"]:
        result = subprocess.run(["/usr/sbin/ipconfig", "getifaddr", device],
                                capture_output=True, text=True)
        if result.returncode == 0 and result.stdout.strip():
            address = ipaddress.IPv4Address(result.stdout.strip())
            if private(address):
                return address
    raise ValueError("No home Wi-Fi address found. Try python3 serve_phone.py followed by your Mac’s private Wi-Fi IPv4 address.")


def page_handler(ip, path, body):
    allowed_host = f"{ip}:{PORT}"

    class Page(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def do_GET(self):
            if (self.path != path or self.headers.get("Host") != allowed_host
                    or not private(ipaddress.IPv4Address(self.client_address[0]))):
                self.send_error(404)
                return
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("Referrer-Policy", "no-referrer")
            self.send_header("X-Frame-Options", "DENY")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.end_headers()
            self.wfile.write(body)
    return Page


def run():
    ip = ipaddress.IPv4Address(sys.argv[1]) if len(sys.argv) > 1 else mac_address()
    if not private(ip):
        raise ValueError("Use a private home Wi-Fi IPv4 address.")
    route = "/" + secrets.token_hex(6)
    page = page_handler(ip, route, HTML.read_bytes())
    print("Use only on trusted home Wi-Fi. HTTP is unencrypted.")
    print("Anyone with the temporary address on this network can view the course.")
    with ThreadingHTTPServer((str(ip), PORT), page) as server:
        print(f"Open in iPhone Safari    http://{ip}:{PORT}{route}")
        print("Keep the Mac awake. Press Control-C here when finished.")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("Stopped.")


if __name__ == "__main__":
    try:
        run()
    except (ValueError, OSError) as exc:
        sys.exit(f"Could not start Puhutaan. {exc}")

