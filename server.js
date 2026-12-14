<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Welcome Mega Grace</title>
<style>
:root{--bg:#050816;--c1:#19e3ff;--c2:#8f5bff;--tx:#eef2ff;--mut:#8b97bd}
*{box-sizing:border-box;margin:0}
html,body{height:100%;background:radial-gradient(60% 50% at 20% 0,#1a1f5c55,transparent),radial-gradient(50% 40% at 90% 100%,#4a1d8a44,transparent),var(--bg);color:var(--tx);font-family:"Avenir Next","Segoe UI",system-ui,sans-serif;overflow:hidden}
#bg{position:fixed;inset:0;z-index:0;pointer-events:none}
main{position:relative;z-index:1;height:100%;display:flex;flex-direction:column;align-items:center;gap:16px;padding:84px 20px 28px;text-align:center;overflow-y:auto}
h1{font-size:clamp(28px,5vw,42px);font-weight:300;letter-spacing:1px}
#st,#sel{color:var(--mut);min-height:20px;font-size:14px}
section{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;max-width:440px}
/* notch island */
#isl{position:fixed;top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:5;width:118px;height:34px;border-radius:22px;background:#000;border:1px solid #ffffff1f;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 10px 34px #000a;transition:width .6s cubic-bezier(.3,1.5,.5,1),height .6s cubic-bezier(.3,1.5,.5,1),border-radius .5s}
#isl.open{width:min(330px,92vw);height:78px;border-radius:40px;justify-content:flex-start;padding:0 22px}
#dot{width:9px;height:9px;border-radius:50%;background:#46506f;transition:.4s}
#dot.on{background:var(--c1);box-shadow:0 0 12px var(--c1)}
#isl.open #dot{display:none}
#isb{display:none;align-items:center;gap:14px;text-align:left;min-width:0}
#isl.open #isb{display:flex}
#rgw{position:relative;width:42px;height:42px;flex:none}
#rgw svg{width:42px;height:42px}
#rg{transition:stroke-dashoffset .2s}
#ck{position:absolute;inset:0;display:grid;place-items:center;font-size:20px;opacity:0;transform:scale(.3);transition:.4s cubic-bezier(.3,1.8,.5,1)}
#isl.done #ck{opacity:1;transform:none}
#it{font-weight:700;font-size:15px}
#is{font-size:12px;color:var(--mut);max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rip{position:fixed;top:27px;left:50%;width:20px;height:20px;margin:-10px;border-radius:50%;border:2px solid var(--c1);z-index:4;pointer-events:none;animation:rp 1.3s ease-out forwards}
@keyframes rp{to{transform:scale(45);opacity:0}}
/* orb */
#orb{width:168px;height:168px;border-radius:50%;display:grid;place-items:center;align-content:center;font-size:42px;cursor:pointer;flex:none;background:radial-gradient(circle at 35% 30%,#fff9,var(--c1) 30%,var(--c2));box-shadow:0 0 60px var(--c2),0 0 120px #19e3ff44;transition:transform .9s cubic-bezier(.6,-.25,.25,1),opacity .7s}
#orb small{font-size:12px;color:#06102a;font-weight:700;max-width:100px}
#orb.fly{opacity:0;animation:none}
.row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.btn{background:#ffffff12;border:1px solid #ffffff2e;color:var(--tx);padding:11px 18px;border-radius:14px;font:inherit;font-size:14px;cursor:pointer;backdrop-filter:blur(10px)}
.btn:hover,.btn:focus-visible{border-color:var(--c1);outline:none}
textarea{width:100%;height:56px;border-radius:14px;border:1px solid #ffffff2e;background:#ffffff0c;color:var(--tx);padding:10px;font:inherit;resize:none}
#cam{width:150px;border-radius:16px;border:2px solid #ffffff30;transform:scaleX(-1)}#cam.hit{border-color:var(--c1);box-shadow:0 0 24px var(--c1)}
#list{display:flex;flex-direction:column;gap:12px;width:100%}
.card{background:#ffffff12;border:1px solid #ffffff2a;border-radius:20px;padding:14px;display:flex;flex-direction:column;gap:8px;align-items:center;backdrop-filter:blur(12px)}
.card.drop{animation:drop 1.15s cubic-bezier(.3,0,.4,1) both}
@keyframes drop{0%{transform:translateY(var(--dy)) scale(.1);opacity:0}15%{opacity:1}60%{transform:translateY(16px) scale(1.04)}80%{transform:translateY(-6px) scale(.99)}100%{transform:none}}
.card img{max-width:100%;max-height:200px;border-radius:12px}.card .doc{font-size:44px}
.card p{white-space:pre-wrap;word-break:break-word;text-align:left;max-height:120px;overflow:auto}
.card a{color:#06102a;background:linear-gradient(90deg,var(--c1),var(--c2));padding:10px 24px;border-radius:12px;text-decoration:none;font-weight:700;cursor:pointer}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01s!important}}
#pair{display:flex;flex-direction:column;align-items:center;gap:8px}
#pair .lbl{color:var(--mut);font-size:13px}
#code{font-size:30px;letter-spacing:8px;font-weight:300;padding-left:8px}
#jc{width:170px;border-radius:14px;border:1px solid #ffffff2e;background:#ffffff0c;color:var(--tx);padding:10px 12px;font:inherit;font-size:14px}
[hidden]{display:none!important}
</style></head><body>
<canvas id="bg"></canvas>
<div id="isl"><span id="dot"></span>
 <div id="isb"><div id="rgw"><svg viewBox="0 0 40 40"><defs><linearGradient id="g"><stop offset="0" stop-color="#19e3ff"/><stop offset="1" stop-color="#8f5bff"/></linearGradient></defs><circle cx="20" cy="20" r="16" fill="none" stroke="#ffffff22" stroke-width="4"/><circle id="rg" cx="20" cy="20" r="16" fill="none" stroke="url(#g)" stroke-width="4" stroke-linecap="round" stroke-dasharray="100.5" stroke-dashoffset="100.5" transform="rotate(-90 20 20)"/></svg><span id="ck">✓</span></div>
 <div><div id="it"></div><div id="is"></div></div></div></div>
<main>
  <h1>Welcome Mega Grace</h1>
  <p id="st">Connecting…</p>
  <div id="pair"><div id="show"><div class="lbl">Type this code on your phone</div><b id="code">------</b></div>
   <div class="row" id="enter"><input id="jc" placeholder="Code from your laptop" maxlength="12" autocapitalize="characters" autocomplete="off"><button class="btn" id="jb">Connect</button></div></div>
  <div id="orb" role="button" tabindex="0">✨<small>Tap, swipe up, or wave</small></div>
  <div class="row">
    <label class="btn">Choose a file<input id="f" type="file" hidden></label>
    <button class="btn" id="wv" hidden>Turn on phone wave</button>
    <button class="btn" id="hd">Turn on hand gesture</button>
  </div>
  <section><textarea id="t" placeholder="Or type text to send"></textarea><button class="btn" id="tb">Use this text</button></section>
  <video id="cam" hidden muted playsinline></video>
  <p id="sel"></p>
  <div id="list"></div>
</main>
<script>
const $=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms));
let me,ws,peers={},pending=null,busy=false,B=[];
/* background particles */
const cv=$('#bg'),cx=cv.getContext('2d');
const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
const P=Array.from({length:70},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+.5,v:Math.random()*.4+.1}));
function burst(x,y,n=80){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=Math.random()*7+2;B.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1})}}
(function loop(){cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle='rgba(25,227,255,.4)';
 P.forEach(p=>{p.y-=p.v;if(p.y<0)p.y=cv.height;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.28);cx.fill()});
 B=B.filter(b=>b.l>0);B.forEach(b=>{b.x+=b.vx;b.y+=b.vy;b.vx*=.96;b.vy*=.96;b.l-=.015;cx.fillStyle=`rgba(143,91,255,${b.l})`;cx.beginPath();cx.arc(b.x,b.y,4*b.l,0,6.28);cx.fill()});
 requestAnimationFrame(loop)})();
/* notch island */
const isl=$('#isl'),ring=$('#rg');let it;
function island(t,s,p){clearTimeout(it);isl.className='open';$('#it').textContent=t;$('#is').textContent=s||'';prog(p||0)}
function prog(p){ring.style.strokeDashoffset=100.5*(1-p)}
function done(t,s){clearTimeout(it);isl.className='open done';$('#it').textContent=t;$('#is').textContent=s||'';prog(1);it=setTimeout(()=>isl.className='',2400)}
function ripple(){const r=document.createElement('div');r.className='rip';document.body.appendChild(r);setTimeout(()=>r.remove(),1400)}
const msg=t=>$('#sel').textContent=t;
/* connection: files relay through the server, paired by a private code */
const PHONE=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches;
let room='';try{room=localStorage.getItem('gw-r2')||''}catch{}
const hh=location.hash.slice(1).toLowerCase().replace(/[^a-z0-9]/g,'');if(hh)room=hh;
if(!room&&!PHONE)room=Array.from({length:6},()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random()*31)]).join('');
$('#code').textContent=room.toUpperCase();$('#show').hidden=PHONE;$('#enter').hidden=!PHONE;
const sig=o=>ws&&ws.readyState===1&&ws.send(JSON.stringify(o));
function setRoom(r){room=r;try{localStorage.setItem('gw-r2',r)}catch{}$('#code').textContent=r.toUpperCase();peers={};ui();sig({t:'join',room})}
const targets=()=>Object.keys(peers);
function ui(){const n=targets().length;$('#dot').classList.toggle('on',n>0);
 $('#st').textContent=n?(PHONE?'Connected to your laptop. Pick something, then wave or point.':'Connected to your phone. Pick something, then point or tap.'):(PHONE?(room?'Waiting for your laptop…':'Type the code shown on your laptop to connect.'):'Open this site on your phone and type the code below.')}
let meta=null,chunks=[],got=0;
function conn(){ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host);ws.binaryType='arraybuffer';
 ws.onopen=()=>room&&sig({t:'join',room});
 ws.onmessage=e=>{
  if(typeof e.data!=='string'){if(meta){const c=e.data.slice(8);chunks.push(c);got+=c.byteLength;meta.size&&prog(got/meta.size)}return}
  const d=JSON.parse(e.data);
  if(d.t==='you'){me=d.id;peers={};d.peers.forEach(i=>peers[i]=1);ui()}
  else if(d.t==='join'){peers[d.id]=1;ui()}
  else if(d.t==='leave'){delete peers[d.id];ui()}
  else if(d.t==='full')msg('That room is full. Check the code.')
  else if(d.t==='file'){meta=d;chunks=[];got=0;island('Receiving',d.name,0)}
  else if(d.t==='text'){island('Receiving','Text',.5);card({text:d.text})}
  else if(d.t==='end'&&meta){card({blob:new Blob(chunks,{type:meta.type}),name:meta.name});meta=null}};
 ws.onclose=()=>{peers={};ui();setTimeout(conn,1500)}}
$('#jb').onclick=()=>{const r=$('#jc').value.toLowerCase().replace(/[^a-z0-9]/g,'');
 if(r.length>=4){setRoom(r);$('#jc').value='';msg('')}else msg('Enter the full code shown on your laptop.')};
/* send */
async function send(item){
 const id=targets()[0];if(!id)return msg(PHONE?'Not connected to your laptop yet. Type the code from your laptop.':'No phone connected yet. Type this code on your phone.');
 if(busy)return;busy=true;
 const orb=$('#orb'),r=orb.getBoundingClientRect(),name=item.file?item.file.name:'Text';
 burst(r.left+r.width/2,r.top+r.height/2,100);
 orb.style.transform=`translateY(${28-(r.top+r.height/2)}px) scale(.12)`;orb.classList.add('fly');
 island('Sending',name,0);
 try{
  if(item.text!=null){sig({t:'text',to:id,text:item.text});prog(.6);await wait(500)}
  else{const f=item.file,pre=new TextEncoder().encode(id.padEnd(8));
   sig({t:'file',to:id,name:f.name,type:f.type,size:f.size});
   for(let o=0;o<f.size;o+=65536){while(ws.bufferedAmount>1e6)await wait(20);
    const buf=await f.slice(o,o+65536).arrayBuffer(),u=new Uint8Array(8+buf.byteLength);u.set(pre);u.set(new Uint8Array(buf),8);
    ws.send(u);prog(Math.min(1,(o+65536)/f.size))}}
  while(ws.bufferedAmount>0)await wait(30);
  sig({t:'end',to:id});ripple();done('Sent',name);msg('');await wait(1500);
 }catch(e){isl.className='';msg('Sending failed. Check your connection and try again.')}
 orb.classList.remove('fly');orb.style.transform='';busy=false}
const trigger=()=>pending?send(pending):msg('Choose a file or type text first.');
/* receive: handled in conn() */
function card(o){done('Received',o.name||'Text');ripple();burst(innerWidth/2,30,160);
 const el=document.createElement('div');el.className='card';
 if(o.text!=null){el.innerHTML='<b>Text received</b><p></p><a>Copy</a>';el.querySelector('p').textContent=o.text;el.querySelector('a').onclick=()=>navigator.clipboard.writeText(o.text)}
 else{const u=URL.createObjectURL(o.blob);
  el.innerHTML=(o.blob.type.startsWith('image/')?`<img src="${u}" alt="">`:'<div class="doc">📄</div>')+'<b></b><a>Download</a>';
  el.querySelector('b').textContent=o.name;const a=el.querySelector('a');a.href=u;a.download=o.name}
 $('#list').prepend(el);
 el.style.setProperty('--dy',(20-el.getBoundingClientRect().top)+'px');el.classList.add('drop')}
/* choose / drop */
const pick=f=>{pending={file:f};msg('Ready: '+f.name+'. Now wave, point, or tap the orb.')};
$('#f').onchange=e=>e.target.files[0]&&pick(e.target.files[0]);
$('#tb').onclick=()=>{const v=$('#t').value.trim();if(v){pending={text:v};msg('Text ready. Now wave, point, or tap the orb.')}};
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer.files[0];f&&pick(f)});
/* gestures: tap, swipe up */
let y0=0;const orb=$('#orb');
orb.onclick=trigger;orb.onkeydown=e=>e.key==='Enter'&&trigger();
orb.addEventListener('touchstart',e=>y0=e.touches[0].clientY);
orb.addEventListener('touchend',e=>{if(y0-e.changedTouches[0].clientY>70)trigger()});
/* gesture: phone wave / push */
if('ontouchstart' in window&&window.DeviceMotionEvent)$('#wv').hidden=false;
let last=0;
$('#wv').onclick=async()=>{
 try{if(DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=='granted')throw 0}catch{return msg('Motion access was blocked. Use swipe up or tap instead.')}
 addEventListener('devicemotion',e=>{const lin=e.acceleration&&e.acceleration.x!=null,a=lin?e.acceleration:(e.accelerationIncludingGravity||{});
  if(Math.hypot(a.x||0,a.y||0,a.z||0)>(lin?14:26)&&Date.now()-last>2000){last=Date.now();trigger()}});
 $('#wv').hidden=true;msg('Phone wave is on. Push or flick your phone toward the screen.')};
/* gesture: hand pointing via camera */
$('#hd').onclick=async()=>{const b=$('#hd'),v=$('#cam');b.disabled=true;msg('Loading hand tracking…');
 try{
  v.srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:320,height:240}});await v.play();v.hidden=false;
  const V='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
  const {FilesetResolver,HandLandmarker}=await import(V+'/vision_bundle.mjs');
  const fs=await FilesetResolver.forVisionTasks(V+'/wasm');
  const hl=await HandLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'},runningMode:'VIDEO',numHands:1});
  let t0=0,cool=0;
  (function tick(){const now=performance.now();
   if(v.readyState>=2){const l=hl.detectForVideo(v,now).landmarks[0];
    const pt=l&&l[8].y<l[6].y&&l[12].y>l[10].y&&l[16].y>l[14].y&&l[20].y>l[18].y&&l[8].y<l[0].y-.2;
    v.classList.toggle('hit',!!pt);
    if(pt&&now>cool){t0=t0||now;if(now-t0>700){t0=0;cool=now+3000;trigger()}}else t0=0}
   requestAnimationFrame(tick)})();
  b.hidden=true;msg('Hand gesture is on. Point your index finger up at the camera to send.')
 }catch(e){msg('Could not start hand tracking: '+e.message);b.disabled=false}};
conn();
</script></body></html>
