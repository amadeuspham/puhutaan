// Audit a clean public checkout or an extracted handoff before staging a deployment.
// Scan file names and common leak patterns. Human review still matters.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const version=fs.readFileSync(path.join(root,'VERSION'),'utf8').trim();
const allow=new Set([
 ...require('./build.cjs').map(f=>'dist/'+f),
 ...('.gitignore README.md START-HERE.md AGENTS.md BACKUP.md CURRICULUM.md DEPLOYMENT.md LICENSE PROJECT.md SOURCES.md TESTS.md VERSION Start-iPhone.command serve_phone.py check_phone.py contrast.cjs verify.cjs portability.cjs standalone.cjs scripts/build.cjs scripts/publish.sh scripts/privacy.cjs scripts/check.sh scripts/smoke.cjs tests/browser.cjs tests/placement.cjs .github/workflows/pages.yml').split(' '),
 'Puhutaan-v'+version+'.html'
]);
if(process.env.GITHUB_ACTIONS==='true'){
 const paths=require('node:child_process').execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
 assert.deepEqual(paths.sort(),[...allow].sort(),'Tracked files differ from the approved public inventory')
}
const skip=new Set(['.git','_site','node_modules','__pycache__','.DS_Store']);
const bad=[/-----BEGIN (?:\w+ )?PRIVATE KEY-----/,/\b(?:github_pat_|gh[pousr]_|sk-proj-)[\w-]{18,}/,/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,/chatgpt\.site|libfile_[\da-f]{20}|appgprj_[\da-f]{12}|\/Users\/[^/]+\//i,/["']format["']\s*:\s*["']puhutaanFI-v\d/];
function walk(dir=''){
 for(const item of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
  const file=dir+item.name;
  if(skip.has(file)||item.name==='.DS_Store')continue;
  if(item.isDirectory()){walk(file+'/');continue}
  assert(item.isFile()&&allow.delete(file),'Unexpected file or link. Keep private files outside the checkout: '+file);
  if(file.endsWith('.png'))continue;
  const src=fs.readFileSync(path.join(root,file),'utf8');
  assert(!bad.some(r=>r.test(src)),'Possible private data in '+file);
  if(file.endsWith('.md'))for(const [,target] of src.matchAll(/\]\((?!https?:|#)([^)]+)\)/g))assert(fs.existsSync(path.join(root,target.split('#')[0])),file+' missing '+target);
 }
}
walk();
assert.equal(allow.size,0,'Missing public files: '+[...allow].join(', '));
console.log('Public file list, local document links and common credential checks passed.')
