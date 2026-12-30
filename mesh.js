'use strict';
(()=>{
// A display subset of the reviewed transverse section. Each frame retains the
// same node indices, signed x/y coordinates and Mach number at the moving nodes.
const byId=id=>document.getElementById(id);
const canvas=byId('section'),ctx=canvas.getContext('2d'),frame=byId('frame'),toggle=byId('toggleMesh'),speed=byId('speed');
const buttons=[...document.querySelectorAll('[data-layer]')],layerLabel=byId('legend'),tip=byId('coords');
const ramp=['030811','091b35','123652','0e657e','1f999d','96c49f','ffb85b','f46b28','ff983e','ffd27c','fff5bc'].map(s=>s.match(/../g).map(c=>parseInt(c,16)));
const table=Array.from({length:256},(_,v)=>{
 const s=v/255*(ramp.length-1),i=Math.min(ramp.length-2,Math.floor(s));
 return ramp[i].map((a,c)=>Math.round(a+(s-i)*(ramp[i+1][c]-a)))
});
let archive,rows,cols,count,n,units,X,Y,M,pixels,idx=32,layer='both',playing=!matchMedia('(prefers-reduced-motion:reduce)').matches;
let loaded=false,visible=false,then=0,tick=0,rate=1,last=-1;
let width,height,buf;
function triangle(a,b,c){
 const x=X[a],y=Y[a],dx=X[b]-x,dy=Y[b]-y,ex=X[c]-x,ey=Y[c]-y;
 const l=Math.max(0,Math.floor(Math.min(x,X[b],X[c]))),r=Math.min(width-1,Math.floor(Math.max(x,X[b],X[c]))),
 t=Math.max(0,Math.floor(Math.min(y,Y[b],Y[c]))),d=Math.min(height-1,Math.floor(Math.max(y,Y[b],Y[c])));
 if(l>r||t>d)return;
 const det=dx*ey-ex*dy;
 if(Math.abs(det)<1e-7)return;
 const px=ey/det,py=-ex/det,qx=-dy/det,qy=dx/det;
 const ma=M[a],mb=M[b]-ma,mc=M[c]-ma;
 for(let j=t;j<=d;j++){
  let p=px*(l+.5-x)+py*(j+.5-y),q=qx*(l+.5-x)+qy*(j+.5-y),k=(j*width+l)*4;
  for(let i=l;i<=r;i++,p+=px,q+=qx,k+=4){
   if(p<-.00001||q<-.00001||p+q>1.00001)continue;
   const color=table[Math.max(0,Math.min(255,Math.round(ma+p*mb+q*mc)))];
   pixels[k]=color[0];pixels[k+1]=color[1];pixels[k+2]=color[2];pixels[k+3]=255
  }
 }
}
function draw(){
 if(!loaded)return;
 const data=16+idx*n*5;
 const p=data%2 ? new Int16Array(archive.slice(data,data+4*n)) : new Int16Array(archive,data,2*n);
 M=new Uint8Array(archive,data+4*n,n);
 const scale=Math.max(width/6.55,height/4.18);
 for(let i=0;i<n;i++){
  X[i]=width/2+(p[2*i]/units-3.39)*scale;
  Y[i]=height/2+(.04-p[2*i+1]/units)*scale
 }
 if(layer!=='mesh'){
  pixels.fill(0);
  for(let j=1;j<rows;j++)for(let i=1;i<cols;i++){
   const k=j*cols+i;
   if(X[k]<-100||X[k]>width+150||Y[k]<-150||Y[k]>height+100)continue;
   triangle(k-cols-1,k-cols,k);triangle(k-cols-1,k,k-1)
  }
  ctx.putImageData(buf,0,0)
 }else{
  ctx.fillStyle='#06101d';ctx.fillRect(0,0,width,height)
 }
 if(layer!=='field'){
  for(let major=0;major<2;major++){
   ctx.beginPath();
   for(let j=0;j<rows;j++){
    if((j%6===0)!==!!major)continue;
    ctx.moveTo(X[j*cols],Y[j*cols]);for(let i=1;i<cols;i++)ctx.lineTo(X[j*cols+i],Y[j*cols+i])
   }
   for(let i=0;i<cols;i++){
    if((i%6===0)!==!!major)continue;
    ctx.moveTo(X[i],Y[i]);for(let j=1;j<rows;j++)ctx.lineTo(X[j*cols+i],Y[j*cols+i])
   }
   ctx.strokeStyle=major?'#a8fff5ce':layer==='mesh'?'#50b5d590':'#86d4ef88';
   ctx.lineWidth=major?1.55:.78;ctx.stroke()
  }
  ctx.fillStyle='#f9ffe4';
  for(let j=0;j<rows;j+=6)for(let i=0;i<cols;i+=6){const k=j*cols+i;ctx.fillRect(X[k]-1.4,Y[k]-1.4,2.8,2.8)}
 }
 byId('clock').textContent=(idx*.25).toFixed(2)+' ms';
 frame.value=idx;frame.setAttribute('aria-valuetext',byId('clock').textContent);
 if(last!==-1)probe(last)
}
function probe(k){
 if(k<0)return;
 last=k;tip.hidden=false;
 tip.textContent='Mach '+(M[k]/51).toFixed(2);
 ctx.beginPath();ctx.arc(X[k],Y[k],6,0,2*Math.PI);ctx.strokeStyle='#071117';ctx.lineWidth=5;ctx.stroke();ctx.lineWidth=2.5;ctx.strokeStyle='white';ctx.stroke()
}
function resize(){
 const box=canvas.getBoundingClientRect(),q=Math.min(1.8,devicePixelRatio,1400/Math.max(1,box.width));
 width=canvas.width=Math.max(1,Math.round(box.width*q));
 height=canvas.height=Math.max(1,Math.round(box.height*q));
 buf=ctx.createImageData(width,height);pixels=buf.data;draw()
}
function advance(ts){
 tick=0;if(!playing||!visible||!loaded||document.hidden||byId('cinema').open)return;
 const dt=1000/15/rate;
 if(!then)then=ts;
 if(ts-then>=dt){
  idx=(idx+1)%count;then=ts-(ts-then)%dt;draw()
 }
 tick=requestAnimationFrame(advance)
}
function sync(){
 cancelAnimationFrame(tick);then=0;
 toggle.textContent=playing?'Ⅱ':'▶';toggle.setAttribute('aria-label',playing?'Pause mesh':'Play mesh');
 tick=requestAnimationFrame(advance)
}
async function load(){
 if(archive)return;
 try{
  const res=await fetch('media/section.bin');
  if(!res.ok)throw Error('Unavailable');
  archive=await res.arrayBuffer();
  [count,rows,cols,units]=new Int32Array(archive,0,4);n=rows*cols;
  if(count!==161||archive.byteLength!==16+count*n*5)throw Error('Incomplete section');
  X=new Float32Array(n);Y=new Float32Array(n);
  byId('loading').hidden=true;loaded=true;resize();sync()
 }catch(e){byId('loading').textContent='Mesh unavailable. See the 3D demo.';playing=false;sync()}
}
new IntersectionObserver(([e])=>{
 visible=e.isIntersecting;if(visible&&!archive)load();sync()
},{rootMargin:'100px'}).observe(canvas);
new ResizeObserver(resize).observe(canvas);
document.addEventListener('visibilitychange',sync);
document.addEventListener('playerview',sync);
toggle.onclick=()=>{playing=!playing;sync()};
speed.onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;speed.textContent=rate+'×';sync()};
frame.oninput=()=>{playing=false;idx=+frame.value;draw();sync()};
buttons.forEach(b=>b.onclick=()=>{
 layer=b.dataset.layer;layerLabel.hidden=layer==='mesh';
 buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));draw()
});
canvas.addEventListener('pointermove',e=>{
 if(!loaded)return;
 let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*width/r.width,y=(e.clientY-r.top)*height/r.height;
 let k=0,minimum=Infinity;
 for(let i=0;i<n;i++){
  const d=(X[i]-x)**2+(Y[i]-y)**2;if(d<minimum){minimum=d;k=i}
 }
 if(k!==last){last=k;draw()}
});
canvas.addEventListener('pointerleave',()=>{last=-1;tip.hidden=true;draw()});
sync();
})();
