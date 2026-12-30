// Run node standalone.cjs from the bundle with Node 22+. No network or third-party packages.
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'dist',f),'utf8');
const out=read('index.html')
 .replace(/<link rel="(manifest|apple-touch-icon|icon)"[^>]*>/g,'')
 .replace('<link rel="stylesheet" href="./style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace(/<script src="\.\/(.+?)"><\/script>/g,(_,name)=>'<script>\n'+read(name).replace(/<\/script/gi,'<\\/script')+'\n</script>');
if(out.includes('<script src=')||out.includes('<link rel=')) throw Error('A resource was not bundled.');
const scripts=[...out.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
if(scripts.length!==17)throw Error('Incorrect script count.');
new Function(scripts.join('\n'));
fs.writeFileSync(path.join(__dirname,'Puhutaan-v2.4.0.html'),out);
console.log('Standalone HTML built with',scripts.length,'embedded scripts.');

