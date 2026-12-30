"""Exercise the phone helper with in-memory requests, without opening a socket."""
from io import BytesIO
from serve_phone import page_handler, HTML, private, ipaddress

ip="192.168.1.15"
body=HTML.read_bytes()
page=page_handler(ip, "/example", body)
def test(path, method="GET", host=ip+":8787", client="192.168.1.16"):
    class Request:
        def makefile(self,*args,**kwargs):
            return BytesIO(f"{method} {path} HTTP/1.1\r\nHost: {host}\r\n\r\n".encode())
        def sendall(self,b):
            output.write(b)
    output=BytesIO()
    page(Request(),(client,5421),None)
    return output.getvalue()

assert test("/example").endswith(body)
for path in ["/", "/START-HERE.md", "/example/../PROJECT.md", "/example?file=secret", "/serve_phone.py"]:
    assert b"404" in test(path).splitlines()[0]
assert b"501" in test("/example","POST").splitlines()[0]
assert b"404" in test("/example",host="unknown").splitlines()[0]
assert b"404" in test("/example",client="203.0.113.11").splitlines()[0]
assert not private(ipaddress.IPv4Address("0.0.0.0"))
print("PASS · home Wi-Fi helper serves only the course file in simulated requests.")

