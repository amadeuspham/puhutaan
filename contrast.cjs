// Check the built-in label palette. Also check computed styles in a browser after changes.
const fs=require('node:fs'),assert=require('node:assert/strict')
const css=fs.readFileSync('dist/index.html','utf8').split('<style>')[1].split('</style>')[0]+fs.readFileSync('dist/style.css','utf8')
assert(!/\.dark\b/.test(css),'Avoid matching a dark theme on an ancestor outside the course')
function color(selector,key='color'){
 const match=css.split('}').filter(rule=>rule.split('{')[0].trim().split(',').includes(selector)).map(rule=>rule.split('{')[1].match(new RegExp('(?:^|;)'+key+':(#[a-f0-9]{6})'))?.[1]).filter(Boolean).pop()
 assert(match,selector+' '+key)
 return match
}
function lum(hex){
 return hex.slice(1).match(/../g).reduce((sum,c,i)=>{
 const v=parseInt(c,16)/255
 return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
 },0.05)
}
function check(fg,bg,min){
 const ratio=lum(color(fg))/lum(color(bg,'background'))
 const contrast=Math.max(ratio,1/ratio)
 console.log(fg,bg,contrast.toFixed(2))
 assert(contrast>=min)
}
for(const bg of ['.hero','.card','.focusPanel','.mint','.gold','.unit.active','body']){
 check('.eyebrow',bg,7)
 check('small',bg,4.5)
}
check('.card.puhutaanNight>.eyebrow','.card.puhutaanNight',7)
