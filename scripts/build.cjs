// Stage only known static files. Reject unexpected files, directories and links.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const files='index.html style.css app.webmanifest icon-192.png icon-512.png icon.svg sw.js app.js audio.js trainer.js progress.js exams.js course.js drills.js vocabulary.js mocks.js expansion.js workbook.js extraDE.js extraFG.js route.js dialogue.js conversation.js settings.js placement.js resources.js'.split(' ');
module.exports=files;
if(require.main===module){
 const input=path.join(root,'dist'),out=path.join(root,'_site');
 assert.equal(fs.lstatSync(input).isDirectory(),true);
 assert.deepEqual(fs.readdirSync(input).sort(),[...files].sort(),'Review any files added to dist/ before publishing');
 const digest=crypto.createHash('sha256');
 for(const file of files){
  const name=path.join(input,file);
  assert(fs.lstatSync(name).isFile(),file);
  digest.update(file).update(fs.readFileSync(name))
 }
 const version=fs.readFileSync(path.join(root,'VERSION'),'utf8').trim();
 assert(/^\d+\.\d+\.\d+$/.test(version));
 const sha=process.env.GITHUB_SHA||'local';
 assert(/^(local|[a-f0-9]{40})$/.test(sha));
 const id=version+'-'+sha.slice(0,12)+'-'+digest.digest('hex').slice(0,12);
 fs.rmSync(out,{force:true,recursive:true});fs.mkdirSync(out);
 for(const file of files)fs.copyFileSync(path.join(input,file),path.join(out,file));
 const sw=path.join(out,'sw.js'),html=path.join(out,'index.html');
 const tabs=['today','learn','practice','review','exams','progress','resources','civics','data'];
 const code=fs.readFileSync(sw,'utf8').replace('const pages=[','const pages=['+tabs.map(t=>"'./"+t+"/',").join(''));
 assert(code.includes("'"+version+"-local'"));
 fs.writeFileSync(sw,code.replace("'"+version+"-local'","'"+id+"'"));
 const page=fs.readFileSync(html,'utf8');
 assert(page.includes('Puhutaan '+version+' ·'));
 fs.writeFileSync(html,page.replace('<title>', '<meta name="puhutaan-build" content="'+id+'"><title>'));
 const nested=fs.readFileSync(html,'utf8').replace(/(src|href)="[.]\//g,'$1="../');
 for(const tab of tabs){
  fs.mkdirSync(path.join(out,tab));
  fs.writeFileSync(path.join(out,tab,'index.html'),nested)
 }
 fs.writeFileSync(path.join(out,'build.txt'),id+'\n');
 console.log('Prepared',id)
}
