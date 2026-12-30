'use strict';
(()=>{
const $=id=>document.getElementById(id);
const loop=$('loop'),control=$('loopControl'),dialog=$('cinema'),video=$('player');
const chapters=[[6,16,26,38],[0,20,44,66]];
const names=['film','reel','spray','jets','cooling','helium'];
const small=matchMedia('(max-width:680px)').matches||!!navigator.connection?.saveData;
const file=['film/'+(small?'VERA-mobile.mp4':'VERA-Fluid-Dynamics.mp4'),'film/VERA-Flow-Studies.mp4'];
let optOut=matchMedia('(prefers-reduced-motion:reduce)').matches||!!navigator.connection?.saveData;
let visible=false,version=0,previous='',focusBack=null;
loop.muted=true;
function motion(){
 if(visible&&!dialog.open&&!optOut&&!document.hidden){
  if(!loop.getAttribute('src'))loop.src='media/jet-loop.mp4';
  loop.play().catch(e=>{if(e.name!=='AbortError'){optOut=true;control.textContent='▶';control.setAttribute('aria-label','Play background')}});
 }else loop.pause();
 document.dispatchEvent(new Event('playerview'));
}
function button(){control.textContent=loop.paused?'▶':'Ⅱ';control.setAttribute('aria-label',loop.paused?'Play background':'Pause background')}
loop.onplaying=loop.onpause=button;control.onclick=()=>{optOut=!loop.paused;motion()};button();control.hidden=false;
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(loop);
document.addEventListener('visibilitychange',motion);
const jumps=[...$('jump').children];
function highlight(){
 let k=-1;chapters[version].forEach((v,i)=>{if(v<=video.currentTime+.01)k=i});
 jumps.forEach((b,i)=>{b.classList.toggle('current',i===k);b.setAttribute('aria-pressed',String(i===k))})
}
function seek(t,start){
 if(video.readyState>=1)video.currentTime=t;
 else video.onloadedmetadata=()=>{video.onloadedmetadata=null;video.currentTime=t};
 if(start)video.play().catch(e=>{if(e.name==='NotSupportedError')$('unavailable').hidden=false})
}
function launch(index,play){
 version=index===0?0:1;
 if(!dialog.open){focusBack=document.activeElement;dialog.showModal()}
 motion();
 $('playing').innerHTML=version?'Flow studies <span>01:30 · Silent</span>':'Fluid Dynamics <span>01:00</span>';
 $('unavailable').hidden=true;
 const src=file[version];
 if(video.getAttribute('src')!==src){
  video.pause();video.onloadedmetadata=null;video.src=src;video.preload='metadata';video.load()
 }
 $('download').href=version?src:'film/VERA-Fluid-Dynamics.mp4';
 $('download').textContent=version?'720p ↓':'1080p ↓';
 seek(index>1?chapters[1][index-2]:0,play);
 highlight()
}
video.ontimeupdate=highlight;video.onerror=()=>{$('unavailable').hidden=false};
jumps.forEach((b,i)=>b.onclick=()=>{seek(chapters[version][i],true);if(version)history.replaceState(null,'','#'+names[i+2])});
document.querySelectorAll('[data-film]').forEach(a=>{
 a.addEventListener('click',ev=>{
  if(ev.button!==0||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||!dialog.showModal)return;
  ev.preventDefault();previous=location.hash;
  const i=a.hasAttribute('data-study')?2+Number(a.dataset.study):Number(a.dataset.film);
  history.pushState({cinema:true},'','#'+names[i]);launch(i,true)
 })
});
function dismiss(){
 if(history.state?.cinema)history.back();
 else{dialog.close();history.replaceState(null,'',previous||location.pathname+location.search)}
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
$('dismiss').onclick=dismiss;
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const b=dialog.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()
});
dialog.onclose=()=>{video.pause();video.onloadedmetadata=null;motion();if(focusBack?.focus)focusBack.focus({preventScroll:true})};
function route(){
 const i=names.indexOf(location.hash.slice(1));
 if(i>=0&&dialog.showModal)launch(i,false);else if(dialog.open)dialog.close()
}
window.addEventListener('hashchange',route);route()
})();
