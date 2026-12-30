'use strict';
(()=>{
const $=id=>document.getElementById(id);
const loop=$('loop'),control=$('loopControl'),dialog=$('cinema'),video=$('player');
const chapters=[[6,16,26,38],[0,20,44,66]];
const names=['film','reel','spray','jets','cooling','helium','car','gpu'];
const small=matchMedia('(max-width:680px)').matches||!!navigator.connection?.saveData;
const file=['film/'+(small?'VERA-mobile.mp4':'VERA-Physics.mp4'),'film/VERA-Flow-Studies.mp4'].map(src=>src+'?v=physics2');
let optOut=matchMedia('(prefers-reduced-motion:reduce)').matches||!!navigator.connection?.saveData;
let visible=false,version=0,previous='',focusBack=null;
loop.muted=true;
function motion(){
 if(visible&&!dialog.open&&!optOut&&!document.hidden){
  if(!loop.getAttribute('src'))loop.src=small?'media/wake-mobile.mp4':'media/wake-loop.mp4';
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
 const which=k===0?'car':k===2?'gpu':'';
 $('toScene').dataset.target=which;
 $('toScene').hidden=!which||dialog.classList.contains('is-3d');
 if(which)$('toScene').setAttribute('aria-label','Explore '+scenes[which].title+' in 3D');
 jumps.forEach((b,i)=>{b.classList.toggle('current',i===k);b.setAttribute('aria-pressed',String(i===k))})
}
function seek(t,start){
 if(video.readyState>=1)video.currentTime=t;
 else video.onloadedmetadata=()=>{video.onloadedmetadata=null;video.currentTime=t};
 if(start)video.play().catch(e=>{if(e.name==='NotSupportedError')$('unavailable').hidden=false})
}
const sceneHost=$('sceneHost');
const scenes={
 car:{title:'Race car · spray and vortices',url:'car/?v=spray4#wake',chapter:'spray'},
 gpu:{title:'GPU cooling · chip and cold plate',url:'gpu/',chapter:'cooling'}
};
function sceneMode(name){
 const scene=scenes[name],on=!!scene;
 dialog.classList.toggle('is-3d',on);
 dialog.setAttribute('aria-label',on?scene.title+' in 3D':'VERA player');
 sceneHost.hidden=$('sceneActions').hidden=!on;
 video.hidden=$('playing').hidden=dialog.querySelector('.player-foot').hidden=on;
 $('toScene').hidden=$('unavailable').hidden=true;
 if(!on){sceneHost.replaceChildren();return}
 video.pause();video.onloadedmetadata=null;
 $('sceneLink').href=scene.url;
 $('playChapter').dataset.target=scene.chapter;
 if(sceneHost.firstChild?.dataset.scene===name)return;
 const viewer=document.createElement('iframe');
 viewer.dataset.scene=name;viewer.title='VERA · '+scene.title;
 viewer.src=$('sceneLink').href;
 viewer.addEventListener('load',()=>{
   const page=viewer.contentDocument;
   if(!page)return;
   const home=page.querySelector('h1 a');
   if(home)home.addEventListener('click',e=>{e.preventDefault();dismiss()});
   const fallback=page.querySelector('#fallback');
   if(fallback)fallback.addEventListener('click',e=>{e.preventDefault();swapTo(scene.chapter)});
   page.addEventListener('keydown',e=>{
     if(e.key==='Escape'){e.preventDefault();dismiss()}
   });
 });
 sceneHost.replaceChildren(viewer);
}
function launch(index,play){
 if(!dialog.open){focusBack=document.activeElement;dialog.showModal()}
 sceneMode(names[index]);
 motion();
 if(scenes[names[index]])return;
 version=index===0?0:1;
 $('playing').innerHTML=version?'Full reel <span>01:30 · Silent</span>':'Physics <span>01:00</span>';
 $('unavailable').hidden=true;
 const src=file[version];
 if(video.getAttribute('src')!==src){
  video.pause();video.onloadedmetadata=null;video.src=src;video.preload='metadata';video.load()
 }
 $('download').href=version?src:'film/VERA-Physics.mp4?v=physics2';
 $('download').textContent=version?'720p ↓':'1080p ↓';
 seek(index>1?chapters[1][index-2]:0,play);
 highlight()
}
video.ontimeupdate=highlight;video.onerror=()=>{$('unavailable').hidden=false};
jumps.forEach((b,i)=>b.onclick=()=>{seek(chapters[version][i],true);if(version)history.replaceState(history.state,'','#'+names[i+2])});
document.querySelectorAll('[data-film],[data-car],[data-gpu]').forEach(a=>{
 a.addEventListener('click',ev=>{
  if(ev.button!==0||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||!dialog.showModal)return;
  ev.preventDefault();previous=location.hash;
  const i=a.hasAttribute('data-gpu')?names.indexOf('gpu'):a.hasAttribute('data-car')?names.indexOf('car'):a.hasAttribute('data-study')?2+Number(a.dataset.study):Number(a.dataset.film);
  history.pushState({cinema:true},'','#'+names[i]);launch(i,true)
 })
});
function swapTo(name){
 history.replaceState(history.state,'','#'+name);
 launch(names.indexOf(name),true);
 $('dismiss').focus({preventScroll:true});
}
$('playChapter').onclick=()=>swapTo($('playChapter').dataset.target);
$('toScene').onclick=()=>swapTo($('toScene').dataset.target);
function dismiss(){
 if(history.state?.cinema)history.back();
 else{
   const back=previous||(['#car','#spray','#gpu','#cooling'].includes(location.hash)?'#demos':'');
   dialog.close();history.replaceState(null,'',back||location.pathname+location.search);
   if(back==='#demos')$('demos').scrollIntoView({behavior:'instant'});
 }
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
$('dismiss').onclick=dismiss;
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const b=dialog.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()
});
dialog.onclose=()=>{sceneMode(false);video.pause();video.onloadedmetadata=null;motion();if(focusBack?.focus)focusBack.focus({preventScroll:true})};
function route(){
 const i=names.indexOf(location.hash.slice(1));
 if(i>=0&&dialog.showModal)launch(i,false);else if(dialog.open)dialog.close()
}
window.addEventListener('hashchange',route);route()
})();
