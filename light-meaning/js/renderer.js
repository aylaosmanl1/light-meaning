/* Physically based relighting of a plaster bust.
   Area light with inverse-square falloff, Lambert shading plus a glossy highlight and eye catchlights, ray-traced soft shadows, film vignette and grain,
   camera white balance fixed at 5600 K. Used on the main thread and inside a Web Worker. */
function RENDERER(){
 const U=.22,BZ=-1.5,C=[0,.2,0];
 /* head, brow, nose, ears, neck, shoulders, eyes, lips, chin. Last value: 1 = eye material */
 const EL=[[0,.28,0,.40,.52,.44,0],[0,.43,.31,.30,.06,.13,0],[0,.20,.40,.065,.15,.11,0],[-.40,.25,0,.06,.12,.08,0],[.40,.25,0,.06,.12,.08,0],[0,-.42,-.02,.19,.36,.19,0],[0,-.98,-.05,.86,.34,.42,0],[-.155,.322,.342,.088,.064,.082,1],[.155,.322,.342,.088,.064,.082,1],[0,.0,.35,.10,.034,.05,0],[0,-.12,.27,.12,.08,.08,0]];
 const norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]};
 const hit=(e,ox,oy,oz,dx,dy,dz)=>{const ax=(ox-e[0])/e[3],ay=(oy-e[1])/e[4],az=(oz-e[2])/e[5],bx=dx/e[3],by=dy/e[4],bz=dz/e[5];const A=bx*bx+by*by+bz*bz,B=2*(ax*bx+ay*by+az*bz),Cc=ax*ax+ay*ay+az*az-1,D=B*B-4*A*Cc;if(D<0)return -1;const q=Math.sqrt(D);let t=(-B-q)/(2*A);if(t>1e-4)return t;t=(-B+q)/(2*A);return t>1e-4?t:-1};
 const raw=k=>{const t=k/100;let r,g,b;if(t<=66){r=255;g=99.4708025861*Math.log(t)-161.1195681661}else{r=329.698727446*Math.pow(t-60,-.1332047592);g=288.1221695283*Math.pow(t-60,-.0755148492)}if(t>=66)b=255;else if(t<=19)b=0;else b=138.5177312231*Math.log(t-10)-305.0447927307;return [r,g,b].map(v=>Math.min(255,Math.max(0,v))/255)};
 const W0=raw(5600);
 const kcol=k=>{const c=raw(k).map((v,i)=>v/W0[i]);const l=.2126*c[0]+.7152*c[1]+.0722*c[2];return c.map(v=>v/l)};
 return function(p,w,h,n){
  const D=new Uint8ClampedArray(w*h*4);
  const ar=p.az*Math.PI/180,er=p.el*Math.PI/180;
  const L=[Math.sin(ar)*Math.cos(er),Math.sin(er),Math.cos(ar)*Math.cos(er)];
  const dist=p.d/U,LP=[C[0]+L[0]*dist,C[1]+L[1]*dist,C[2]+L[2]*dist];
  const up=Math.abs(L[1])>.9?[1,0,0]:[0,1,0];
  const u=norm([L[1]*up[2]-L[2]*up[1],L[2]*up[0]-L[0]*up[2],L[0]*up[1]-L[1]*up[0]]);
  const v=[L[1]*u[2]-L[2]*u[1],L[2]*u[0]-L[0]*u[2],L[0]*u[1]-L[1]*u[0]];
  const R=p.size<.03?0:(.015+p.size*.55)/U,SR=[],OX=[],OY=[];
  for(let i=0;i<n;i++){SR.push(Math.sqrt((i+.5)/n)*R);OX.push((i+.5)/n);OY.push((i*.7548776662+.5)%1)}
  const kc=kcol(p.k),fc=kc.map(x=>(x+1)/2),rc=kcol(p.rimK||p.k),bc=kc.map(x=>x*.5+.5);
  const KL=p.pw*2.25/(U*U),kl=p.pw*(1.5/p.d)**2,sg=p.az>=0?1:-1;
  const LF=norm([-sg*.35,.15,1]),LR=norm([-sg*.55,.45,-.7]);
  const fE=p.fill*kl,rE=p.rim*2.4,bE=p.bg*.9;
  const Sc=Math.min(w/2.2,h/2.75),cx=w/2,cy=h*.55;
  const M=new Uint8Array(w*h),W1=w+1,ID=new Int8Array(W1*(h+1));
  const prim=(x,y)=>{let best=1e9,bi=-1;for(let k=0;k<EL.length;k++){const t=hit(EL[k],x,y,5,0,0,-1);if(t>0&&t<best){best=t;bi=k}}return [bi,best]};
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++)ID[j*W1+i]=prim((i-cx)/Sc,(cy-j)/Sc)[0];
  let o=0;
  for(let j=0;j<h;j++){for(let i=0;i<w;i++,o+=4){
   const hs=(((i*2654435761)^(j*40503))>>>0),rot=(hs%4096)/4096*6.2832;
   let a0=0,a1=0,a2=0,nb=0;
   const c0=ID[j*W1+i],edge=c0!==ID[j*W1+i+1]||c0!==ID[(j+1)*W1+i]||c0!==ID[(j+1)*W1+i+1];
   let cen=null;if(!edge)cen=prim((i+.5-cx)/Sc,(cy-j-.5)/Sc);
   for(let s=0;s<n;s++){
    const x=edge?(i+OX[s]-cx)/Sc:(i+.5-cx)/Sc,y=edge?(cy-j-OY[s])/Sc:(cy-j-.5)/Sc;
    const pr=edge?prim(x,y):cen,bi=pr[0],best=pr[1];
    let pz,nx,ny,nz,alb,bg=0,ks=0,ex=1;
    if(bi<0){pz=BZ;nx=0;ny=0;nz=1;alb=.52;bg=1;nb++}
    else{const e=EL[bi];pz=5-best;const m=norm([(x-e[0])/(e[3]*e[3]),(y-e[1])/(e[4]*e[4]),(pz-e[2])/(e[5]*e[5])]);nx=m[0];ny=m[1];nz=m[2];alb=.86;ks=.05;ex=16;if(e[6]){alb=.42;ks=.9;ex=260}}
    const qx=x+nx*1e-3,qy=y+ny*1e-3,qz=pz+nz*1e-3;
    const th=s*2.39996+rot,sa=SR[s]*Math.cos(th),sb=SR[s]*Math.sin(th);
    const dx=LP[0]+u[0]*sa+v[0]*sb-qx,dy=LP[1]+u[1]*sa+v[1]*sb-qy,dz=LP[2]+u[2]*sa+v[2]*sb-qz,r2=dx*dx+dy*dy+dz*dz,c=(nx*dx+ny*dy+nz*dz)/Math.sqrt(r2);
    let ek=0,sp=0;
    if(c>0){let vis=1;for(let k=0;k<EL.length;k++){const t=hit(EL[k],qx,qy,qz,dx,dy,dz);if(t>0&&t<1){vis=0;break}}if(vis){ek=c/r2*KL;if(!bg){const il=1/Math.sqrt(r2),hx=dx*il,hy=dy*il,hz=dz*il+1,hl=Math.hypot(hx,hy,hz),nh=(nx*hx+ny*hy+nz*hz)/hl;if(nh>0)sp=ks*Math.pow(nh,ex)*ek*1.6}}}
    const ef=fE*Math.max(0,(nx*LF[0]+ny*LF[1]+nz*LF[2]+.3)/1.3)*(bg?.6:1);
    const erim=bg?0:rE*Math.pow(Math.max(0,nx*LR[0]+ny*LR[1]+nz*LR[2]),1.5);
    const eb=bg?bE*Math.exp(-(x*x+(y-.25)*(y-.25))/1.8):0;
    const fs=bg?0:ks*.5*Math.pow(Math.max(0,nz*.9+ny*.1),ex*.5)*ef;
    a0+=alb*(kc[0]*ek+rc[0]*erim+fc[0]*ef+bc[0]*eb+.014)+kc[0]*sp+fc[0]*fs;a1+=alb*(kc[1]*ek+rc[1]*erim+fc[1]*ef+bc[1]*eb+.014)+kc[1]*sp+fc[1]*fs;a2+=alb*(kc[2]*ek+rc[2]*erim+fc[2]*ef+bc[2]*eb+.014)+kc[2]*sp+fc[2]*fs}
   const gx=i/w-.5,gy=j/h-.52,vg=1-.55*(gx*gx*1.1+gy*gy*1.4),gr=((hs>>>4)%997/997-.5)*.028,dth=((hs>>>12)%256/255-.5)/255,tm=l=>Math.max(0,Math.min(255,((Math.pow(1-Math.exp(-1.6*l/n),.85))*vg+gr+dth)*255+.5));
   D[o]=tm(a0);D[o+1]=tm(a1);D[o+2]=tm(a2);D[o+3]=255;
   if(nb===n)M[j*w+i]=1}}
  /* denoise soft shadows on the backdrop: 3x3 average over backdrop-only pixels */
  if(R>0){const S2=D.slice();for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const id=j*w+i;if(!M[id])continue;let r=0,g=0,bb=0,c=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const q=id+y*w+x;if(M[q]){const o4=q*4;r+=S2[o4];g+=S2[o4+1];bb+=S2[o4+2];c++}}const o4=id*4;D[o4]=r/c;D[o4+1]=g/c;D[o4+2]=bb/c}}
  return D;
 };
}
