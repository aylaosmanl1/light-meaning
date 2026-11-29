/* Responsive table labels for small screens */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})

{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=RENDERER();
const LINE="No, I am your father.";
const raw=k=>{const t=k/100;let r,g,b;if(t<=66){r=255;g=99.47*Math.log(t)-161.12}else{r=329.7*Math.pow(t-60,-.1332);g=288.12*Math.pow(t-60,-.0755)}if(t>=66)b=255;else if(t<=19)b=0;else b=138.52*Math.log(t-10)-305.04;return [r,g,b].map(v=>Math.min(255,Math.max(0,v))/255)};
const kcss=k=>{const c=raw(k),m=Math.max(...c);return 'rgb('+c.map(v=>Math.round(v/m*255)).join(',')+')'};
const planSVG=(p,lab)=>{const c=100,rd=x=>x*Math.PI/180,sg=p.az>=0?1:-1,ang=rd(p.az),rr=36+Math.min(p.d,4)/4*48,lx=c+Math.sin(ang)*rr,ly=c+Math.cos(ang)*rr,col=kcss(p.k);
 const px=-Math.cos(ang),py=Math.sin(ang),w=3+p.size*16,f=n=>n.toFixed(1);let g='<circle cx="100" cy="100" r="86" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-dasharray="3 6"/>';
 const T=(x,y,t)=>lab?'<text x="'+f(x)+'" y="'+f(y)+'" text-anchor="middle">'+t+'</text>':'';
 g+='<path d="M'+f(lx+px*w)+' '+f(ly+py*w)+'L'+f(c+px*15)+' '+f(c+py*15)+'L'+f(c-px*15)+' '+f(c-py*15)+'L'+f(lx-px*w)+' '+f(ly-py*w)+'Z" fill="'+col+'" opacity=".5"/>';
 if(p.fill>.04){const a=rd(-sg*28),x=c+Math.sin(a)*72,y=c+Math.cos(a)*72;g+='<path d="M'+f(x)+' '+f(y)+'L'+f(c-12)+' '+f(c)+'L'+f(c+12)+' '+f(c)+'Z" fill="currentColor" opacity=".08"/><circle cx="'+f(x)+'" cy="'+f(y)+'" r="8" fill="#fff" stroke="currentColor" stroke-width="2.5" opacity="'+(.45+Math.min(p.fill,1)*.55).toFixed(2)+'"/>'+T(x+(x<c?-6:6),y+24,'Fill')}
 if(p.rim>.08){const a=rd(180-sg*38),x=c+Math.sin(a)*66,y=c+Math.cos(a)*66;g+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="8" fill="'+kcss(p.rimK||p.k)+'" stroke="currentColor" stroke-width="2.5"/>'+T(x,y-15,'Back light')}
 g+='<rect x="89" y="177" width="22" height="15" rx="4" fill="currentColor"/><path d="M95 177L100 168L105 177Z" fill="currentColor"/>'+T(140,189,'Camera');
 g+='<circle cx="100" cy="100" r="15" fill="#ece8e1" stroke="currentColor" stroke-width="2.5"/><path d="M95 113L100 121L105 113" fill="#ece8e1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>';
 g+='<circle cx="'+f(lx)+'" cy="'+f(ly)+'" r="11" fill="'+col+'" stroke="currentColor" stroke-width="2.5"/>'+T(lx,ly+(ly>c?28:-17),'Key light');
 return '<svg viewBox="0 0 200 200" role="img" aria-label="Top-view lighting plot">'+g+'</svg>'};
const kname=k=>k<2300?'candle / fire':k<3600?'tungsten / golden hour':k<4800?'low sun':k<6000?'daylight':k<7500?'overcast':'shade / blue sky';
const kgrad='linear-gradient(90deg,'+[1900,2600,3400,4300,5600,6500,8000,10000].map(kcss).join(',')+')';
document.documentElement.style.setProperty('--kgrad',kgrad);

const P={
 dign:{n:'Dignified',t:'45° key',az:45,el:35,d:1.5,pw:1,size:.35,k:5600,fill:.25,rim:.15,rimK:5600,bg:.4},
 secr:{n:'Secretive',t:'Toplight',az:8,el:72,d:1.4,pw:1,size:.25,k:3400,fill:.03,rim:.05,rimK:3400,bg:.08},
 sini:{n:'Sinister',t:'Underlight',az:0,el:-45,d:.8,pw:.3,size:.1,k:2100,fill:0,rim:0,rimK:2100,bg:0},
 conf:{n:'Conflicted',t:'Split light',az:90,el:6,d:1.2,pw:.7,size:.04,k:4300,fill:.02,rim:0,rimK:4300,bg:.05},
 anon:{n:'Anonymous',t:'Silhouette',az:0,el:10,d:4,pw:.15,size:.3,k:6500,fill:0,rim:.9,rimK:6500,bg:1},
 nost:{n:'Nostalgic',t:'Golden window',az:-60,el:18,d:2,pw:1.6,size:.8,k:3000,fill:.35,rim:.35,rimK:3000,bg:.4},
 clin:{n:'Clinical',t:'Cool high-key',az:0,el:25,d:1.2,pw:.75,size:1,k:7500,fill:.7,rim:0,rimK:7500,bg:.9},
 elec:{n:'Electric',t:'Mixed colour',az:-70,el:15,d:1.2,pw:.9,size:.2,k:2400,fill:.05,rim:.95,rimK:9500,bg:.12},
 remb:{az:45,el:40,d:1.5,pw:1,size:.3,k:4300,fill:.12,rim:0,rimK:4300,bg:.12},
 barry:{az:-35,el:5,d:.9,pw:.45,size:.3,k:1900,fill:.15,rim:.1,rimK:1900,bg:.05},
 br49:{az:30,el:20,d:2,pw:1.4,size:1,k:1900,fill:.6,rim:.2,rimK:1900,bg:.9},
 moon:{az:-60,el:15,d:1.6,pw:.6,size:.6,k:10000,fill:.1,rim:.6,rimK:10000,bg:.08},
 s1:{az:0,el:-32,d:.4,pw:.07,size:.12,k:6800,fill:0,rim:0,rimK:6800,bg:0},
 s2:{az:-90,el:8,d:1.5,pw:1,size:.6,k:9500,fill:.14,rim:.2,rimK:9500,bg:.15},
 s3:{az:-45,el:30,d:2,pw:1.6,size:.85,k:3200,fill:.65,rim:.35,rimK:3200,bg:.5}};
P.godf=P.secr;
const K=['az','el','d','pw','size','k','fill','rim','rimK','bg'];
const pick=o=>{const r={};K.forEach(k=>r[k]=o[k]);return r};
let st=pick(P.dign),cur='dign';

const rad=x=>x*Math.PI/180,cl=x=>Math.max(0,Math.min(1,x));
const ratioOf=p=>p.fill>.004?(1+p.fill)/p.fill:Infinity;
const srcDeg=p=>2*Math.atan((.015+p.size*.55)/p.d)*180/Math.PI;
function moodOf(p){
 const a=Math.abs(p.az),kl=p.pw*(1.5/p.d)**2,face=kl*Math.max(0,.25+.75*Math.cos(rad(p.az))*Math.cos(rad(p.el))),rt=ratioOf(p),lr=Math.log2(Math.min(rt,64));
 let dir;
 if(p.bg>.5&&face<.25)dir='sil';else if(p.el<=-15)dir='under';else if(p.el>=58)dir='top';else if(a>=125)dir='sil';else if(a>=70)dir='side';else if(a>=22)dir='k45';else dir='front';
 const T={front:['Open',.15,.05,'Light from the front removes shadows and hides nothing. It\'s the look of beauty shots, ID photos and a lot of advertising.'],
  k45:['Dignified',.15,.15,'Light from about 45° above and to the side shows the shape of the face but keeps both eyes visible. It looks like normal sunlight, so it feels natural and trustworthy.'],
  side:['Conflicted',.5,.45,'Light from the side splits the face into a bright half and a dark half, a classic film-noir sign of a character with two sides.'],
  top:['Secretive',.65,.6,'Light from straight above puts the eyes in shadow. We can\'t read someone without their eyes, so they feel secretive. This is the famous Godfather look.'],
  under:['Sinister',.9,.35,'Light from below almost never happens in nature, so the face looks distorted and unfamiliar. It\'s the torch-under-the-chin horror look.'],
  sil:['Anonymous',.6,.9,'The face is darker than the background, so only the outline is left. We see a shape, not a person.']}[dir];
 let word=T[0],why=T[3];
 const c=cl((lr-1.5)/3.5);
 let thr=T[1]+c*.18+(kl<.35?.08:0)+(p.size<.12?.05:p.size>.6?-.08:0);
 let con=T[2]+c*.25+(kl<.35?.15:0);
 const cold=cl((Math.log(p.k)-Math.log(1900))/(Math.log(10000)-Math.log(1900)));
 const easy=dir==='k45'||dir==='front';
 if(p.rim>.55&&Math.abs(p.rimK-p.k)>3500){word='Electric';why+=' Mixing warm and cool light in one frame looks unreal on purpose, like a heightened, emotional version of the scene.'}
 else if((p.k<=2200||p.k>=9000)&&p.bg>=.6){word='Uncanny';thr+=.25;why="When the whole world, not just one lamp, is drenched in one strong colour, reality itself looks wrong. It feels like a warning, like Las Vegas in Blade Runner 2049."}
 else if(easy&&p.k<=3600&&rt<4){word='Nostalgic';thr-=.08;why+=' Warm, soft light with gentle shadows reminds us of late afternoon sun, so it feels safe and a little nostalgic.'}
 else if(easy&&p.k>=7000&&rt<3){word='Clinical';thr+=.1;why+=' Cold, even light with almost no shadows feels like a lab, a hospital or a tech store: clean but distant.'}
 else why+=p.k<=3600?' The warm colour adds a feeling of firelight and evening sun.':p.k>=6500?' The cool colour adds a feeling of night, shade and screens.':'';
 const tags=[rt>=8?'high contrast':rt>=3.2?'medium contrast':'low contrast',kname(p.k),p.size<.12?'hard shadows':p.size>.6?'soft shadows':'crisp shadows'];
 if(kl<.3)tags.push('dim');
 return {word,why,thr:cl(thr),con:cl(con),cold,tags};
}

/* render queue: background worker, progressive quality, latest-wins */
let worker=null,busy=null;const jobs=new Map();
let ready=false;
try{const src='const R=('+RENDERER.toString()+')();onmessage=e=>{const d=e.data;if(d.asset){R.set(d.asset);return}const px=R(d.p,d.w,d.h,d.n);postMessage({key:d.key,w:d.w,h:d.h,px},[px.buffer])}';
 worker=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
 worker.onmessage=e=>{const j=busy;busy=null;if(j)paint(j,e.data.px);pump()};
 worker.onerror=()=>{const j=busy;worker=null;busy=null;if(j&&!jobs.has(j.key))jobs.set(j.key,j);pump()};
}catch(e){worker=null}
function submit(key,cv,p,w,h,n,prio){if(!w||!h)return;jobs.set(key,{key,cv,p:{...p},w,h,n,prio});pump()}
function pump(){if(!ready||busy||!jobs.size)return;let b=null;for(const j of jobs.values())if(!b||j.prio>b.prio)b=j;jobs.delete(b.key);busy=b;
 if(worker)worker.postMessage({key:b.key,p:b.p,w:b.w,h:b.h,n:b.n});
 else setTimeout(()=>{const px=R(b.p,b.w,b.h,b.n);busy=null;paint(b,px);pump()},0)}
function paint(j,px){const cv=j.cv;let off=cv._off;if(!off)off=cv._off=document.createElement('canvas');if(off.width!==j.w||off.height!==j.h){off.width=j.w;off.height=j.h}
 off.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px.buffer||px),j.w,j.h),0,0);
 const ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(off,0,0,cv.width,cv.height)}
/* load the pepper: colour map + surface map, then start rendering */
{const get=src=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=src});
 Promise.all([get('img/pepper_a.png'),get('img/pepper_n.png')]).then(([ia,ib])=>{const N=ia.naturalWidth,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});
  x.drawImage(ia,0,0);const a=x.getImageData(0,0,N,N).data;x.clearRect(0,0,N,N);x.drawImage(ib,0,0);const b=x.getImageData(0,0,N,N).data;
  const asset={N,a:new Uint8Array(a),b:new Uint8Array(b)};R.set(asset);if(worker)worker.postMessage({asset});ready=true;pump()})
 .catch(()=>{ready=true;pump()})}
const fitCv=cv=>{const el=cv.parentElement,d=Math.min(2,window.devicePixelRatio||1),W=Math.round(el.clientWidth*d),H=Math.round(el.clientHeight*d);if(W&&H&&(cv.width!==W||cv.height!==H)){cv.width=W;cv.height=H;return true}return false};

const main=$('#main'),stage=$('#stage');let idle=0;
function draw(fast){const W=main.width,H=main.height;if(!W)return;
 const lw=fast?180:Math.min(420,Math.round(W/1.35));const lh=Math.round(lw*H/W);
 submit('main',main,st,lw,lh,fast?4:10,10);clearTimeout(idle);if(fast)idle=setTimeout(()=>draw(false),150)}
new ResizeObserver(()=>{if(fitCv(main))draw(false)}).observe(stage);

/* controls */
const pct=v=>Math.round(v*100)+'%';
const SL={
 az:{lab:'Left / right',min:-180,max:180,st:1,f:v=>(v===0?'front':Math.abs(v)+'° '+(v>0?'right':'left'))},
 el:{lab:'Up / down',min:-80,max:80,st:1,f:v=>(v===0?'eye level':Math.abs(v)+'° '+(v>0?'above':'below'))},
 d:{lab:'Distance',min:.3,max:4,st:.05,f:v=>v.toFixed(2)+' m'},
 pw:{lab:'Brightness',min:.02,max:2,st:.01,f:pct},
 fill:{lab:'Fill light (lifts the shadows)',min:0,max:1,st:.01,f:v=>v<.005?'off':pct(v)+' of key'},
 k:{lab:'Light colour',min:1900,max:10000,st:50,f:v=>v+' K',trk:1},
 size:{lab:'Light size',min:0,max:1,st:.01,f:v=>'⌀ '+((.015+v*.55)*2).toFixed(2)+' m'},
 rim:{lab:'Rim light',min:0,max:1,st:.01,f:pct},
 rimK:{lab:'Rim colour',min:1900,max:10000,st:50,f:v=>v+' K',trk:1},
 bg:{lab:'Backdrop light',min:0,max:1,st:.01,f:pct}};
const sliders=(id,keys)=>{$(id).innerHTML=keys.map(k=>{const s=SL[k];return '<label class="sl"><span class="sl-h"><span>'+s.lab+'</span><output id="o-'+k+'"></output></span><input type="range" id="r-'+k+'" min="'+s.min+'" max="'+s.max+'" step="'+s.st+'"'+(s.trk?' style="--trk:'+kgrad+'"':'')+'></label>'}).join('')};
sliders('#s-dir',['az','el']);sliders('#s-int',['d','pw','fill']);sliders('#s-col',['k']);sliders('#s-sha',['size']);sliders('#s-acc',['rim','rimK','bg']);
const CH={
 dir:[['Front',{az:0,el:15}],['45° key',{az:45,el:35}],['Side',{az:90,el:5}],['Top',{az:8,el:72}],['Below',{az:0,el:-45}],['Behind',{az:170,el:20}]],
 col:[[1900,'Candle'],[3200,'Tungsten'],[3500,'Golden hour'],[5600,'Daylight'],[6500,'Overcast'],[10000,'Blue sky']].map(r=>[r[1],{k:r[0]},kcss(r[0])]),
 sha:[['Bare bulb',{size:0}],['Fresnel',{size:.08}],['Softbox',{size:.45}],['Window',{size:.9}]]};
const chipsHTML=(id,list)=>{$(id).innerHTML=list.map((c,i)=>'<button type="button" data-i="'+i+'" aria-pressed="false">'+(c[2]?'<i style="background:'+c[2]+'"></i>':'')+c[0]+'</button>').join('')};
chipsHTML('#c-dir',CH.dir);chipsHTML('#c-col',CH.col);chipsHTML('#c-sha',CH.sha);
$('#moods').innerHTML=['dign','secr','sini','conf','anon','nost','clin','elec'].map(id=>'<button class="mood" type="button" data-m="'+id+'" aria-pressed="false"><i style="background:'+(P[id].rim>.55&&Math.abs(P[id].rimK-P[id].k)>3500?'linear-gradient(90deg,'+kcss(P[id].k)+' 50%,'+kcss(P[id].rimK)+' 50%)':'radial-gradient(circle at 35% 35%,#fff,'+kcss(P[id].k)+' 60%)')+'"></i><span><b>'+P[id].n+'</b><small>'+P[id].t+'</small></span></button>').join('');

/* undo + tween */
const hist=[];let pushed=false;
const snap=()=>{hist.push({...st});if(hist.length>60)hist.shift();$('#undo').disabled=false};
const begin=()=>{if(!pushed){snap();pushed=true}};
const end=()=>{pushed=false};
let tw=0;
function tweenTo(target,label){cancelAnimationFrame(tw);const from={...st},to={...st,...target},t0=performance.now(),D=matchMedia('(prefers-reduced-motion: reduce)').matches?0:520;cur=label||'';
 const step=now=>{const t=D?Math.min(1,(now-t0)/D):1,e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;K.forEach(k=>st[k]=from[k]+(to[k]-from[k])*e);
  if(t<1){sync(true);tw=requestAnimationFrame(step)}else{K.forEach(k=>st[k]=to[k]);sync(false)}};
 tw=requestAnimationFrame(step)}

const sun=$('#sun'),sunl=$('#sunl');
const near=(a,b,t)=>Math.abs(a-b)<=t;
let fc=200;
function sync(fast){
 Object.keys(SL).forEach(k=>{const r=$('#r-'+k),s=SL[k],v=st[k];if(Math.abs(+r.value-v)>s.st/2)r.value=v;r.style.setProperty('--v',((v-s.min)/(s.max-s.min)*100)+'%');$('#o-'+k).textContent=s.f(k==='k'||k==='rimK'?Math.round(v/50)*50:k==='az'||k==='el'?Math.round(v):v)});
 stage.style.setProperty('--lc',kcss(st.k)); sun.style.left=(50+st.az/180*46)+'%';sun.style.top=(50-st.el/80*44)+'%';sun.style.background=kcss(st.k);
 const behind=Math.abs(st.az)>95;sun.classList.toggle('behind',behind);sunl.hidden=!behind;
 const a=Math.round(st.az),e=Math.round(st.el);
 $('#dval').textContent='Light is '+(a===0?'straight in front':Math.abs(a)+'° to the '+(a>0?'right':'left'))+', '+(e===0?'at eye level':Math.abs(e)+'° '+(e>0?'above':'below'))+'.';
 const rt=ratioOf(st),kl=st.pw*(1.5/st.d)**2;
 $('#n-int').innerHTML='<b>Rule of thumb:</b> twice as far means four times dimmer. At '+st.d.toFixed(2)+' m the light is '+Math.round(kl*100)+'% as bright as at 1.5 m. Contrast between the lit and shadow side: '+(isFinite(rt)?rt.toFixed(1)+' : 1':'maximum (no fill light)')+(isFinite(rt)&&rt<3?', soft and friendly.':isFinite(rt)&&rt<8?', moody.':', very dramatic.');
 const sd=srcDeg(st);
 $('#n-sha').innerHTML='<b>Rule of thumb:</b> the bigger the light looks from the face, the softer the shadows. This one looks '+sd.toFixed(sd<10?1:0)+'° wide, so the shadows are '+(sd<6?'hard':sd<20?'medium':'soft')+'. The sun looks only 0.5° wide, so its shadows are sharp.';
 CH.dir.forEach((c,i)=>$('#c-dir [data-i="'+i+'"]').setAttribute('aria-pressed',near(st.az,c[1].az,4)&&near(st.el,c[1].el,4)));
 CH.col.forEach((c,i)=>$('#c-col [data-i="'+i+'"]').setAttribute('aria-pressed',near(st.k,c[1].k,60)));
 CH.sha.forEach((c,i)=>$('#c-sha [data-i="'+i+'"]').setAttribute('aria-pressed',near(st.size,c[1].size,.03)));
 $$('.mood').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===cur));
 const m=moodOf(st);$('#word').textContent=m.word;$('#why').textContent=m.why;
 $('#tags').innerHTML=m.tags.map(t=>'<span>'+t+'</span>').join('');
 $('#m1').style.left=(m.thr*100)+'%';$('#m2').style.left=(m.con*100)+'%';$('#m3').style.left=(m.cold*100)+'%';
 $('#plot').innerHTML=planSVG(st);
 fc=(fc+1)%86400;$('#tc').textContent='00:42:'+String(17+Math.floor(fc/24)%43).padStart(2,'0')+':'+String(fc%24).padStart(2,'0');
 draw(fast);
}
Object.keys(SL).forEach(k=>{const r=$('#r-'+k);r.addEventListener('input',()=>{begin();st[k]=+r.value;cur='';sync(true)});r.addEventListener('change',()=>{end();draw(false)})});
[['#c-dir','dir'],['#c-col','col'],['#c-sha','sha']].forEach(([id,g])=>$(id).addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;snap();tweenTo(CH[g][+b.dataset.i][1],'')}));
$('#moods').addEventListener('click',ev=>{const b=ev.target.closest('.mood');if(!b)return;snap();tweenTo(pick(P[b.dataset.m]),b.dataset.m)});
$('#undo').addEventListener('click',()=>{const s=hist.pop();if(s)tweenTo(s,'');$('#undo').disabled=!hist.length});
$('#reset').addEventListener('click',()=>{snap();tag.textContent=LINE;tagSync();tweenTo(pick(P.dign),'dign')});

/* drag the light on the photo */
const hint=$('#hint');let hintOff=false;try{hintOff=localStorage.getItem('lm-hint')==='1'}catch(e){}
if(hintOff)hint.classList.add('off');
const setFrom=ev=>{const r=stage.getBoundingClientRect();const px=(ev.clientX-r.left)/r.width*100,py=(ev.clientY-r.top)/r.height*100;
 st.az=Math.max(-180,Math.min(180,(px-50)/46*180));st.el=Math.max(-80,Math.min(80,-(py-50)/44*80));cur='';sync(true)};
stage.addEventListener('pointerdown',ev=>{if(ev.target.closest('.tag'))return;cancelAnimationFrame(tw);begin();stage.setPointerCapture(ev.pointerId);stage.classList.add('drag');setFrom(ev);
 if(!hintOff){hintOff=true;hint.classList.add('off');try{localStorage.setItem('lm-hint','1')}catch(e){}}});
stage.addEventListener('pointermove',ev=>{if(stage.hasPointerCapture(ev.pointerId))setFrom(ev)});
const up=()=>{if(stage.classList.contains('drag')){stage.classList.remove('drag');end();draw(false)}};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
stage.addEventListener('keydown',ev=>{if(ev.target!==stage)return;const k={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,5],ArrowDown:[0,-5]}[ev.key];if(!k)return;ev.preventDefault();snap();st.az=Math.max(-180,Math.min(180,st.az+k[0]));st.el=Math.max(-80,Math.min(80,st.el+k[1]));cur='';sync(false)});

/* editable headline */
const tag=$('#tag');tag.setAttribute('contenteditable','plaintext-only');if(!tag.isContentEditable)tag.setAttribute('contenteditable','true');
const tagSync=()=>{const t=(tag.textContent||'').trim()||LINE;$$('.fr .subt').forEach(x=>x.textContent=t)};
tag.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();tag.blur()}});
tag.addEventListener('input',()=>{if(tag.textContent.length>48)tag.textContent=tag.textContent.slice(0,48);tagSync()});
tag.addEventListener('blur',()=>{if(!tag.textContent.trim())tag.textContent=LINE;tagSync()});

/* tabs */
const tabs=$$('#tabs [role=tab]');
const selTab=(id,focus)=>{tabs.forEach(t=>{const on=t.id==='t-'+id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;$('#'+t.getAttribute('aria-controls')).hidden=!on;if(on&&focus)t.focus()})};
$('#tabs').addEventListener('click',ev=>{const t=ev.target.closest('[role=tab]');if(t)selTab(t.id.slice(2))});
$('#tabs').addEventListener('keydown',ev=>{const i=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');const d=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0;if(!d)return;ev.preventDefault();selTab(tabs[(i+d+tabs.length)%tabs.length].id.slice(2),true)});
const goLab=()=>$('#lab').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
$$('[data-tab]').forEach(b=>b.addEventListener('click',()=>{selTab(b.dataset.tab);goLab()}));

$('#copy').addEventListener('click',async()=>{const b=$('#copy'),rt=ratioOf(st),m=moodOf(st);
 const t='Key: '+Math.round(st.az)+'° horizontal, '+Math.round(st.el)+'° height, '+st.d.toFixed(2)+' m, output '+pct(st.pw)+', source ⌀ '+((.015+st.size*.55)*2).toFixed(2)+' m ('+srcDeg(st).toFixed(1)+'°), '+Math.round(st.k/50)*50+' K. Fill '+pct(st.fill)+' of key (ratio '+(isFinite(rt)?rt.toFixed(1)+':1':'no fill')+'). Rim '+pct(st.rim)+' at '+Math.round(st.rimK/50)*50+' K. Backdrop '+pct(st.bg)+'. Camera WB 5600 K. Reads as: '+m.word+' ('+m.tags.join(', ')+').';
 try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){b.textContent='Copy blocked here'}setTimeout(()=>b.textContent='Copy lighting spec',1600)});

/* case studies */
const CASES=[
 {id:'remb',yr:'1600s onward',k:4300,dir:'Side window',t:'Rembrandt lighting',m:'Painting, then photography',pal:['#120c07','#3b2716','#7a5230','#b9844c','#e6c08c'],cr:'Rembrandt van Rijn, Self-Portrait (1659), National Gallery of Art, Washington (public domain)',l:'One window light from high up and to the side; most of the picture stays dark.',ph:'The 45° angle shapes the face, and the light falls off before it reaches the background.',mn:'Serious and thoughtful, a face coming out of the dark.',src:'Hecht (2017)'},
 {id:'godf',yr:'1972',k:3400,dir:'From above',t:'The Godfather',m:'Film, cinematographer Gordon Willis',pal:['#0b0806','#2a1b11','#563722','#9a6b3c','#d6a46a'],cr:'The Godfather (1972), Paramount Pictures',l:'Light from straight above, often leaving Brando\'s eyes in shadow.',ph:'The brow blocks the light, so we can\'t see his eyes or read his intentions.',mn:'Power, secrets and danger.',src:'Morgan (2014); British Film Institute (2014)'},
 {id:'barry',yr:'1975',k:1900,dir:'Candles only',t:'Barry Lyndon',m:'Film, Stanley Kubrick',pal:['#140b05','#43260e','#8a501e','#cc863a','#f0c27c'],cr:'Barry Lyndon (1975), Warner Bros.',l:'Night scenes lit only by real candles, filmed with super-fast lenses first made for NASA.',ph:'Candlelight is dim and very warm (about 1900 K), so everything glows orange and soft.',mn:'Like stepping into an old painting: intimate and real.',src:'ZEISS (2022)'},
 {id:'moon',yr:'2016',k:10000,dir:'Blue night',t:'Moonlight',m:'Film, cinematographer James Laxton',pal:['#07101f','#0f2c4c','#1d5f84','#4aa7c4','#c88a5c'],cr:'Moonlight (2016), A24',l:'Night and dusk scenes by the Miami sea are bathed in soft, cool blue light. For the night beach scene there was no real light at all, so every light was added.',ph:'High-kelvin light reads as night, while soft sources keep the skin warm against the blue.',mn:'Dreamy, quiet and tender, like the play it is based on: In Moonlight Black Boys Look Blue.',src:'ARRI (2016)'},
 {id:'br49',yr:'2017',k:1900,dir:'Orange haze',t:'Blade Runner 2049',m:'Film, cinematographer Roger Deakins',pal:['#2a1305','#74360c','#bd5f19','#e58d38','#f7c47e'],cr:'Blade Runner 2049 (2017), Alcon Entertainment / Warner Bros.',l:'Las Vegas is drowned in thick orange haze, while Los Angeles stays cold and grey.',ph:'The haze scatters light everywhere and removes almost all the blue, so nothing looks normal.',mn:'A dead, dangerous world. Each city gets its own colour and mood.',src:'Bosley (2017); LBB Online (2017); Deakins (n.d.)'}];
const kdot=c=>c.k2?'linear-gradient(90deg,'+kcss(c.k)+' 50%,'+kcss(c.k2)+' 50%)':kcss(c.k);
$('#casegrid').innerHTML=CASES.map(c=>'<article class="tile case"><div class="ph film" data-view="lab"><canvas data-p="'+c.id+'"></canvas><img class="still" alt="Still from '+c.t+'" loading="lazy" data-src="'+(c.still===false?'':'img/stills/'+c.id+'.jpg')+'"><div class="lb t"><span>'+c.yr+'</span><span>'+c.k+(c.k2?' / '+c.k2:'')+' K</span></div><div class="lb b"><span class="subt">'+c.t+'</span></div><div class="plot">'+planSVG(P[c.id])+'</div><div class="vtog" hidden role="group" aria-label="Choose view"><button type="button" data-v="still" aria-pressed="false">Real</button><button type="button" data-v="lab" aria-pressed="true">Lab</button></div></div><div class="cpal" title="Colour palette">'+c.pal.map(h=>'<i style="background:'+h+'"></i>').join('')+'</div><div class="in"><span class="kchip"><i style="background:'+kdot(c)+'"></i>'+c.dir+'</span><h3>'+c.t+' <span class="yr">('+c.yr.replace(' onward','–')+')</span></h3><div class="med">'+c.m+'</div><ul class="facts"><li><b>Light</b><span>'+c.l+'</span></li><li><b style="background:var(--teal)">Why</b><span>'+c.ph+'</span></li><li><b style="background:var(--tang)">Feel</b><span>'+c.mn+'</span></li></ul><p class="src">Sources: '+c.src+'</p><p class="cr" hidden>Still: '+c.cr+'</p><button class="link" type="button" data-load="'+c.id+'" style="margin-top:auto">Recreate in the lab</button></div></article>').join('')+
 '<div class="common" style="background:var(--teal);color:#16131c"><h3>What they have in common</h3><div class="pal">'+CASES.map(c=>'<div><i style="background:'+kdot(c)+'"></i><span>'+c.yr.replace(' onward','+')+'</span></div>').join('')+'</div><p style="margin:0">Four lean warm, one goes cool. Warm light feels human and pulls us close; cool light turns the night dreamy and private. Darkness and angle then decide how much we can see. These ideas shape my OFFLINE plan.</p></div>';
/* real film stills: shown only if the image file exists in img/stills/ */
$$('.case .ph').forEach(ph=>{const img=ph.querySelector('.still'),tog=ph.querySelector('.vtog'),cr=ph.closest('.case').querySelector('.cr');
 const set=v=>{ph.dataset.view=v;tog.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v))};
 img.addEventListener('load',()=>{tog.hidden=false;cr.hidden=false;set('still')});
 img.addEventListener('error',()=>img.remove());
 tog.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)set(b.dataset.v)});
 if(img.dataset.src)img.src=img.dataset.src;else img.remove()});

/* analysis thumbs + scenes */
const GEN=[['Documentary','dign'],['Thriller','secr'],['Horror','sini'],['Film noir','conf'],['Mystery','anon'],['Romance','nost'],['Sci-fi','clin'],['Music video','elec']];
$('#frames').innerHTML=GEN.map(g=>'<div class="fr"><div class="ph film"><canvas data-p="'+g[1]+'"></canvas><div class="lb t"></div><div class="lb b"><span class="subt">'+LINE+'</span></div></div><div class="frcap"><b>'+g[0]+'</b><span>reads as '+moodOf(P[g[1]]).word.toLowerCase()+'</span></div></div>').join('');
$('#plot3').innerHTML=planSVG({az:45,el:30,d:1.5,pw:1,size:.4,k:5600,fill:.4,rim:.6,rimK:5600,bg:.3},true);
const SC=[
 {id:'s1',based:'Horror underlight; the dark isolation of The Godfather; light fading with distance.',clock:'23:47',dot:'#3a5bff',h:'Isolated',time:'Scene 1, still scrolling',spec:[['Light','Only the phone screen'],['Angle','From below'],['Colour','Cool blue (about 6500 K)'],['Shadows','Fairly hard'],['Contrast','Very high'],['Background','Pitch black']],why:'Light from below makes the face look unfamiliar, and the dark erases the room. "irl hits different." sounds sarcastic: the only "real life" here is a screen.'},
 {id:'s2',based:'Film-noir split light; colour as a state of mind, like the cities in Blade Runner 2049.',clock:'05:50',dot:'#ff8fb1',h:'In between',time:'Scene 2, phone face down',spec:[['Light','Window before sunrise'],['Angle','From the side'],['Colour','Cold blue (about 9500 K)'],['Shadows','Soft'],['Contrast','Medium-high'],['Background','Visible but cold']],why:'Side light splits the face in two: half here, half not. The softer shadows say the worst is over, but the cold colour says warmth hasn\'t arrived yet.'},
 {id:'s3',based:'Rembrandt\'s 45° light; the candle warmth of Barry Lyndon; warm light looks more appealing.',clock:'07:10',dot:'#ff6b35',h:'Present',time:'Scene 3, here',spec:[['Light','Sun through a thin curtain'],['Angle','45° side and above'],['Colour','Warm golden (about 3200 K)'],['Shadows','Very soft'],['Contrast','Low'],['Background','The room is back']],why:'Sun-like light shows both eyes, the warm colour feels like home, and the room comes back. Now "irl hits different." actually means it.'}];
$('#scenes').innerHTML=SC.map(s=>'<article class="scene"><div class="clock" style="--dot:'+s.dot+'">'+s.clock+'</div><div class="tile"><div class="ph film"><canvas data-p="'+s.id+'"></canvas><div class="lb t"><span>OFFLINE</span><span>'+s.time.split(',')[0]+'</span></div><div class="lb b"><span class="subt">irl hits different.</span></div></div><div class="in"><span class="mute small">'+s.time+'</span><h3>'+s.h+'</h3><span class="pill">Lab reads: '+moodOf(P[s.id]).word.toLowerCase()+'</span><dl>'+s.spec.map(r=>'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>').join('')+'</dl><div class="basis"><b>Based on</b>'+s.based+'</div><div class="plot" style="width:120px;margin:0 0 12px">'+planSVG(P[s.id])+'</div><p>'+s.why+'</p><button class="btn" type="button" data-load="'+s.id+'">Open in the lab</button></div></div></article>').join('');
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-load]');if(!b)return;const id=b.dataset.load;snap();
 if(id[0]==='s'&&id.length===2){tag.textContent="irl hits different.";tagSync()}else if(tag.textContent==="irl hits different."){tag.textContent=LINE;tagSync()}
 selTab('dir');goLab();setTimeout(()=>tweenTo(pick(P[id]),''),250)});

/* small renders, low priority */
const smalls=[...$$('canvas[data-p]')];
const smallKey=cv=>cv.dataset.p;
const roS=new ResizeObserver(es=>es.forEach(e=>{const cv=e.target.querySelector('canvas');if(fitCv(cv)){const w=Math.min(300,Math.round(cv.width/1.1)),h=Math.round(w*cv.height/cv.width);submit('s-'+smallKey(cv)+'-'+smalls.indexOf(cv),cv,P[smallKey(cv)],w,h,10,1)}}));
smalls.forEach(cv=>roS.observe(cv.parentElement));

/* Planck curves, normalised to each curve's peak inside the visible band */
{const sv=$('#planck');if(sv){const W=320,H=180,L=34,Rm=10,T0=10,B0=40,x=l=>L+(l-380)/400*(W-L-Rm),c2=1.4388e-2;
 const Bf=(l,T)=>Math.pow(l*1e-9,-5)/(Math.exp(c2/(l*1e-9*T))-1);
 let g='<defs><linearGradient id="vis" x1="0" x2="1"><stop offset="0" stop-color="#7b2cbf"/><stop offset=".15" stop-color="#3a5bff"/><stop offset=".35" stop-color="#22b8cf"/><stop offset=".48" stop-color="#40c057"/><stop offset=".62" stop-color="#fcc419"/><stop offset=".78" stop-color="#ff6b35"/><stop offset="1" stop-color="#c92a2a"/></linearGradient></defs>';
 g+='<rect x="'+L+'" y="'+(H-B0+18)+'" width="'+(W-L-Rm)+'" height="8" rx="3" fill="url(#vis)"/>';
 [400,500,600,700].forEach(l=>{g+='<line x1="'+x(l)+'" x2="'+x(l)+'" y1="'+T0+'" y2="'+(H-B0)+'" stroke="#16131c" stroke-opacity=".12"/><text x="'+x(l)+'" y="'+(H-4)+'" font-size="11" text-anchor="middle" fill="#5d5867">'+l+'</text>'});
 g+='<text x="'+(W-Rm)+'" y="'+(H-B0+14)+'" font-size="11" text-anchor="end" fill="#5d5867">λ (nm)</text>';
 g+='<text x="10" y="'+((H-B0+T0)/2)+'" font-size="11" fill="#5d5867" transform="rotate(-90 10 '+((H-B0+T0)/2)+')" text-anchor="middle">relative power</text>';
 g+='<line x1="'+L+'" x2="'+L+'" y1="'+T0+'" y2="'+(H-B0)+'" stroke="#16131c" stroke-width="1.5"/><line x1="'+L+'" x2="'+(W-Rm)+'" y1="'+(H-B0)+'" y2="'+(H-B0)+'" stroke="#16131c" stroke-width="1.5"/>';
 [[1900,'#e8590c'],[3200,'#f59f00'],[5600,'#868e96'],[10000,'#3a5bff']].forEach(([T,col])=>{let mx=0;const pts=[];for(let l=380;l<=780;l+=5){const v=Bf(l,T);pts.push([l,v]);if(v>mx)mx=v}
  g+='<polyline fill="none" stroke="'+col+'" stroke-width="3" stroke-linejoin="round" points="'+pts.map(([l,v])=>x(l).toFixed(1)+','+(H-B0-(v/mx)*(H-B0-T0)).toFixed(1)).join(' ')+'"/>'});
 sv.innerHTML=g}}
/* principle diagrams */
$('#isq').innerHTML=[1,1.5,2,3,4].map(d=>{const e=1/(d*d);return '<span>'+d+' m</span><div class="bar" style="width:'+(e*100)+'%"></div><span class="n">'+Math.round(e*100)+'%, '+(d===1?'0':'−'+(2*Math.log2(d)).toFixed(1))+' stops</span>'}).join('');
$('#balls').innerHTML=[['Top','50% 4%'],['45°','30% 22%'],['Side','4% 50%'],['Below','50% 96%'],['Behind','']].map(b=>'<div><div class="ball" style="background:'+(b[1]?'radial-gradient(circle at '+b[1]+',#fff 0,#d9d9d4 18%,#76766f 55%,#2a2a2a 85%)':'radial-gradient(circle,#2a2a2a 62%,#6c6c66 70%,#fafaf7 74%)')+'"></div>'+b[0]+'</div>').join('');
$('#ksw').innerHTML=[[1900,'Candle'],[3200,'Tungsten'],[3500,'Golden hour'],[5600,'Daylight'],[6500,'Overcast'],[10000,'Blue sky']].map(r=>'<div><i style="background:'+kcss(r[0])+'"></i>'+r[1]+'<br><span class="mute">'+r[0]+' K</span></div>').join('');

sync(false);
}

/* ===== 2025 polish: progress bar, cursor spotlight, reveals, light-coloured glow ===== */
{const d=document.documentElement;d.classList.add('js');
 const bar=document.getElementById('prog');let pend=false;
 const upd=()=>{pend=false;const m=d.scrollHeight-innerHeight;bar.style.setProperty('--p',m>0?Math.min(1,scrollY/m):0)};
 addEventListener('scroll',()=>{if(!pend){pend=true;requestAnimationFrame(upd)}},{passive:true});upd();
 const hero=document.querySelector('.hero');let hp=false,hx=0,hy=0;
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hx=e.clientX-r.left;hy=e.clientY-r.top;if(!hp){hp=true;requestAnimationFrame(()=>{hp=false;hero.style.setProperty('--mx',hx+'px');hero.style.setProperty('--my',hy+'px')})}});
 const sel='section[id]>.wrap>h2,.lede,.prob>*,.rq>*,.pc,.tp3,.case,.common,.trio>*,.strip,.duo2>*,.brief>*,.scene,.disc3>*,.tbl,.concl>div,.apa li';
 const els=[...document.querySelectorAll(sel)].filter(e=>!e.closest('#lab'));
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target,sib=[...el.parentElement.children].filter(x=>x.classList.contains('rv'));el.style.transitionDelay=Math.min(sib.indexOf(el),5)*70+'ms';el.classList.add('on');io.unobserve(el)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>{e.classList.add('rv');io.observe(e)})}
}
