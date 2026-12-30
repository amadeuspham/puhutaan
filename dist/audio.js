'use strict';
let currentRec=null, voiceTask=null, clips=new Map(),audioUrls=[],recBusy=false;
function localVoices(){return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^fi([-_]|$)/i.test(v.lang)&&v.localService)}
function stopVoice(){if(voiceTask){voiceTask=null;window.speechSynthesis?.cancel()}}
function say(txt,speed=1,ended=()=>{},error=()=>{},voiceIndex=0){
 stopVoice();let v=localVoices();
 if(!v.length){toast('No on-device Finnish voice found. Use the partner script or install a Finnish voice.');error();return false}
 let msg=new SpeechSynthesisUtterance(txt);voiceTask=msg;msg.voice=v[voiceIndex%v.length];msg.lang='fi-FI';msg.rate=speed;
 msg.onend=()=>{if(msg===voiceTask){voiceTask=null;ended()}};
 msg.onerror=()=>{if(msg===voiceTask){voiceTask=null;toast('Could not play Finnish. Use the partner script.');error()}};
 window.speechSynthesis.speak(msg);return true
}
function voiceButton(text){return `<span class="row screen" data-voice="${E(text)}">${b('Play Finnish','say(this.parentNode.dataset.voice)','soft mini')}${b('Slower','say(this.parentNode.dataset.voice,.77)','line mini')}${b('Stop','stopVoice()','line mini')}</span>`}
function recorder(id){return `<div class="note notice" data-rec="${id}"><div class="row">${b('Record answer',`startRec('${id}')`,'mini')}${b('Stop & save','stopRec()','line mini')}</div><div class="recstatus" aria-live="polite"></div><div class="playback"></div><small>Audio stays here. Record again to replace this take. If unavailable, use Voice Memos or speak to your partner.</small></div>`}
let dbPromise;
function db(){if(!dbPromise)dbPromise=new Promise((yes,no)=>{const r=indexedDB.open('puhutaanClips',1);r.onupgradeneeded=()=>r.result.createObjectStore('clips');r.onsuccess=()=>yes(r.result);r.onerror=no});return dbPromise}
async function clipOp(op,...args){let database=await db();return new Promise((ok,no)=>{let tx=database.transaction('clips',op==='get'||op==='getAllKeys'?'readonly':'readwrite');let req=tx.objectStore('clips')[op](...args);tx.oncomplete=()=>ok(req.result);tx.onerror=tx.onabort=no})}
async function getClip(id){try{return clips.get(id)||await clipOp('get',id)}catch{return clips.get(id)}}
function stopRec(){
 if(!currentRec)return;let {rec,stream,interval}=currentRec;currentRec=null;clearInterval(interval);
 if(rec.state!=='inactive')rec.stop();stream.getTracks().forEach(t=>t.stop())
}
async function startRec(id){
 if(currentRec||recBusy)return toast('Finish the current recording first.');
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('Microphone unavailable. Use Voice Memos or a partner.');
 let el=document.querySelector('[data-rec="'+id+'"]'),stream;recBusy=true;
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!el?.isConnected){stream.getTracks().forEach(t=>t.stop());return}
 const rec=new MediaRecorder(stream),pieces=[],begin=Date.now();rec.ondataavailable=e=>{if(e.data.size)pieces.push(e.data)};
 rec.onstop=async()=>{if(currentRec?.rec===rec)stopRec();if(!pieces.length){toast('No audio captured. Check microphone access.');return}
 let blob=new Blob(pieces,{type:rec.mimeType||pieces[0].type});clips.set(id,blob);
 try{await clipOp('put',blob,id);clips.delete(id)}catch{toast('Temporary audio. Download it before closing.')}
 el.querySelector('.recstatus').textContent='Take saved';refreshClips()};
 rec.start();let status=el.querySelector('.recstatus');status.textContent='Recording…';const interval=setInterval(()=>{let seconds=Math.floor((Date.now()-begin)/1000);status.textContent='Recording · '+fmt(seconds);if(seconds>=600)stopRec()},500);
 currentRec={id,rec,stream,interval};
 }catch{stream?.getTracks().forEach(t=>t.stop());toast('Microphone unavailable. Allow access in the browser or use Voice Memos.')}finally{recBusy=false}
}
function playTag(id,blob){const url=URL.createObjectURL(blob);audioUrls.push(url);return `<audio controls playsinline preload="metadata" src="${url}"></audio><div class="row"><a class="button mini line" href="${url}" download="Puhutaan-${id}.${blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm'}">Download</a>${b('Delete',`delClip('${id}')`,'plain')}</div>`}
async function delClip(id){if(!confirm('Delete this take from this device?'))return;clips.delete(id);try{await clipOp('delete',id)}catch{}refreshClips()}
async function refreshClips(){
 for(let el of document.querySelectorAll('[data-rec],[data-take]')){let id=el.dataset.rec||el.dataset.take;let blob=await getClip(id);if(el.isConnected)(el.querySelector('.playback')||el).innerHTML=blob?playTag(id,blob):''}
 let list=$('audioList');if(list){let ids=new Set(clips.keys());try{for(let id of await clipOp('getAllKeys'))if(safeId(id))ids.add(id)}catch{}list.innerHTML=ids.size?'':'<p class="muted">No takes yet.</p>';for(let id of ids){let clip=await getClip(id);if(clip&&list.isConnected)list.insertAdjacentHTML('beforeend',`<div class="listrow">${E(id)}${playTag(id,clip)}</div>`)}}
}
function attachAudio(){for(let url of audioUrls)URL.revokeObjectURL(url);audioUrls=[];refreshClips()}
window.addEventListener('pagehide',()=>{stopRec();stopVoice()});
if(window.speechSynthesis)localVoices();
