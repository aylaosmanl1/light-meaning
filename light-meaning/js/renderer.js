/* Physically based relighting of a humanoid bust built from ellipsoids.
   Area light with inverse-square falloff, Lambert shading, glossy highlights and eye catchlights,
   ray-traced soft shadows, camera white balance fixed at 5600 K, film vignette and grain.
   Runs on the main thread and inside a Web Worker. */
function RENDERER(){
 const U=.22,BZ=-1.5,C=[0,.2,0];
 /* [x, y, z, radius x, radius y, radius z, material]  material: 0 skin, 1 eye, 2 hair */
 const BIG=[
  [0,.36,-.04,.36,.40,.42,0],    // cranium
  [0,.14,.06,.30,.36,.34,0],     // face and jaw
  [0,.45,-.1,.39,.38,.44,2],     // hair
  [-.345,.25,-.02,.05,.10,.08,0],// ears
  [.345,.25,-.02,.05,.10,.08,0],
  [0,-.34,-.04,.165,.30,.16,0],  // neck
  [0,-.99,-.06,.80,.41,.36,0]];  // shoulders
 const DET=[
  [0,.38,.265,.24,.062,.125,0],  // brow ridge
  [-.118,.298,.305,.07,.046,.062,1],// eyes
  [.118,.298,.305,.07,.046,.062,1],
  [0,.25,.40,.033,.10,.05,0],    // nose bridge
  [0,.165,.43,.048,.045,.05,0],  // nose tip
  [-.042,.15,.395,.03,.026,.035,0],// nostrils
  [.042,.15,.395,.03,.026,.035,0],
  [0,.065,.39,.085,.024,.04,0],  // upper lip
  [0,.022,.38,.078,.028,.04,0],  // lower lip
  [0,-.075,.28,.09,.07,.09,0]];  // chin
 const EL=BIG.concat(DET),NB=BIG.length;
 const DC=[0,.15,.3],DR2=.38*.38; /* bounding sphere of the face details */
 const MAT=[[.86,.05,16],[.42,.9,260],[.32,.08,10]];
 const norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]};
 const hit=(e,ox,oy,oz,dx,dy,dz)=>{const ax=(ox-e[0])/e[3],ay=(oy-e[1])/e[4],az=(oz-e[2])/e[5],bx=dx/e[3],by=dy/e[4],bz=dz/e[5];const A=bx*bx+by*by+bz*bz,B=2*(ax*bx+ay*by+az*bz),Cc=ax*ax+ay*ay+az*az-1,D=B*B-4*A*Cc;if(D<0)return -1;const q=Math.sqrt(D);let t=(-B-q)/(2*A);if(t>1e-4)return t;t=(-B+q)/(2*A);return t>1e-4?t:-1};
 /* does the ray (segment t in 0..tmax) come near the face details at all? */
 const nearDet=(ox,oy,oz,dx,dy,dz,tmax)=>{const px=ox-DC[0],py=oy-DC[1],pz=oz-DC[2],dd=dx*dx+dy*dy+dz*dz;let t=-(px*dx+py*dy+pz*dz)/dd;if(t<0)t=0;else if(t>tmax)t=tmax;const qx=px+dx*t,qy=py+dy*t,qz=pz+dz*t;return qx*qx+qy*qy+qz*qz<DR2};
 const raw=k=>{const t=k/100;let r,g,b;if(t<=66){r=255;g=99.4708025861*Math.log(t)-161.1195681661}else{r=329.698727446*Math.pow(t-60,-.1332047592);g=288.1221695283*Math.pow(t-60,-.0755148492)}if(t>=66)b=255;else if(t<=19)b=0;else b=138.5177312231*Math.log(t-10)-305.0447927307;return [r,g,b].map(v=>Math.min(255,Math.max(0,v))/255)};
 const W0=raw(5600);
 const kcol=k=>{const c=raw(k).map((v,i)=>v/W0[i]);const l=.2126*c[0]+.7152*c[1]+.0722*c[2];return c.map(v=>v/l)};
 /* filmic tone curve as a lookup table */
 const TL=new Float32Array(4097);for(let i=0;i<=4096;i++)TL[i]=Math.pow(1-Math.exp(-1.6*i/512),.85);
 const tmap=(l,n,vg,gr,dth)=>{const x=l/n*512,ix=x>=4096?4096:x|0;return Math.max(0,Math.min(255,(TL[ix]*vg+gr+dth)*255+.5))};
 /* first object hit by a camera ray at (x,y): [index, t] */
 const prim=(x,y)=>{let best=1e9,bi=-1;for(let k=0;k<NB;k++){const t=hit(EL[k],x,y,5,0,0,-1);if(t>0&&t<best){best=t;bi=k}}
  const ex=x-DC[0],ey=y-DC[1];if(ex*ex+ey*ey<DR2)for(let k=NB;k<EL.length;k++){const t=hit(EL[k],x,y,5,0,0,-1);if(t>0&&t<best){best=t;bi=k}}
  return [bi,best]};
 const shadow=(qx,qy,qz,dx,dy,dz)=>{for(let k=0;k<NB;k++){const t=hit(EL[k],qx,qy,qz,dx,dy,dz);if(t>0&&t<1)return true}
  if(nearDet(qx,qy,qz,dx,dy,dz,1))for(let k=NB;k<EL.length;k++){const t=hit(EL[k],qx,qy,qz,dx,dy,dz);if(t>0&&t<1)return true}
  return false};
 return function(p,w,h,n){
  const D=new Uint8ClampedArray(w*h*4);
  const ar=p.az*Math.PI/180,er=p.el*Math.PI/180;
  const L=[Math.sin(ar)*Math.cos(er),Math.sin(er),Math.cos(ar)*Math.cos(er)];
  const dist=p.d/U,LP=[C[0]+L[0]*dist,C[1]+L[1]*dist,C[2]+L[2]*dist];
  const up=Math.abs(L[1])>.9?[1,0,0]:[0,1,0];
  const u=norm([L[1]*up[2]-L[2]*up[1],L[2]*up[0]-L[0]*up[2],L[0]*up[1]-L[1]*up[0]]);
  const v=[L[1]*u[2]-L[2]*u[1],L[2]*u[0]-L[0]*u[2],L[0]*u[1]-L[1]*u[0]];
  const R=p.size<.03?0:(.015+p.size*.55)/U,SR=[],OX=[],OY=[],CS=[],SN=[];
  for(let i=0;i<n;i++){SR.push(Math.sqrt((i+.5)/n)*R);OX.push((i+.5)/n);OY.push((i*.7548776662+.5)%1);CS.push(Math.cos(i*2.39996));SN.push(Math.sin(i*2.39996))}
  const kc=kcol(p.k),fc=kc.map(x=>(x+1)/2),rc=kcol(p.rimK||p.k),bc=kc.map(x=>x*.5+.5);
  const KL=p.pw*2.25/(U*U),kl=p.pw*(1.5/p.d)**2,sg=p.az>=0?1:-1;
  const LF=norm([-sg*.35,.15,1]),LR=norm([-sg*.55,.45,-.7]);
  const fE=p.fill*kl,rE=p.rim*2.4,bE=p.bg*.9;
  const Sc=Math.min(w/2.2,h/2.75),cx=w/2,cy=h*.55;
  const M=new Uint8Array(w*h),W1=w+1,ID=new Int8Array(W1*(h+1));
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++)ID[j*W1+i]=prim((i-cx)/Sc,(cy-j)/Sc)[0];
  let o=0;
  for(let j=0;j<h;j++){for(let i=0;i<w;i++,o+=4){
   const hs=(((i*2654435761)^(j*40503))>>>0),rot=(hs%4096)/4096*6.2832,cr=Math.cos(rot),sr=Math.sin(rot);
   let a0=0,a1=0,a2=0,nb=0;
   const c0=ID[j*W1+i],edge=c0!==ID[j*W1+i+1]||c0!==ID[(j+1)*W1+i]||c0!==ID[(j+1)*W1+i+1];
   let cen=null;if(!edge)cen=prim((i+.5-cx)/Sc,(cy-j-.5)/Sc);
   for(let s=0;s<n;s++){
    const x=edge?(i+OX[s]-cx)/Sc:(i+.5-cx)/Sc,y=edge?(cy-j-OY[s])/Sc:(cy-j-.5)/Sc;
    const pr=edge?prim(x,y):cen,bi=pr[0],best=pr[1];
    let pz,nx,ny,nz,alb,bg=0,ks=0,ex=1;
    if(bi<0){pz=BZ;nx=0;ny=0;nz=1;alb=.52;bg=1;nb++}
    else{const e=EL[bi],m=MAT[e[6]];pz=5-best;const nn=norm([(x-e[0])/(e[3]*e[3]),(y-e[1])/(e[4]*e[4]),(pz-e[2])/(e[5]*e[5])]);nx=nn[0];ny=nn[1];nz=nn[2];alb=m[0];ks=m[1];ex=m[2]}
    const qx=x+nx*1e-3,qy=y+ny*1e-3,qz=pz+nz*1e-3;
    const sa=SR[s]*(CS[s]*cr-SN[s]*sr),sb=SR[s]*(SN[s]*cr+CS[s]*sr);
    const dx=LP[0]+u[0]*sa+v[0]*sb-qx,dy=LP[1]+u[1]*sa+v[1]*sb-qy,dz=LP[2]+u[2]*sa+v[2]*sb-qz,r2=dx*dx+dy*dy+dz*dz,il=1/Math.sqrt(r2),c=(nx*dx+ny*dy+nz*dz)*il;
    let ek=0,sp=0;
    if(c>0&&!shadow(qx,qy,qz,dx,dy,dz)){ek=c/r2*KL;if(!bg){const hx=dx*il,hy=dy*il,hz=dz*il+1,nh=(nx*hx+ny*hy+nz*hz)/Math.sqrt(hx*hx+hy*hy+hz*hz);if(nh>.5)sp=ks*Math.pow(nh,ex)*ek*1.6}}
    const ef=fE*Math.max(0,(nx*LF[0]+ny*LF[1]+nz*LF[2]+.3)/1.3)*(bg?.6:1);
    const erim=bg?0:rE*Math.pow(Math.max(0,nx*LR[0]+ny*LR[1]+nz*LR[2]),1.5);
    const eb=bg?bE*Math.exp(-(x*x+(y-.25)*(y-.25))/1.8):0;
    const fs=bg||ks<.2?0:ks*.5*Math.pow(Math.max(0,nz*.9+ny*.1),ex*.5)*ef;
    a0+=alb*(kc[0]*ek+rc[0]*erim+fc[0]*ef+bc[0]*eb+.014)+kc[0]*sp+fc[0]*fs;
    a1+=alb*(kc[1]*ek+rc[1]*erim+fc[1]*ef+bc[1]*eb+.014)+kc[1]*sp+fc[1]*fs;
    a2+=alb*(kc[2]*ek+rc[2]*erim+fc[2]*ef+bc[2]*eb+.014)+kc[2]*sp+fc[2]*fs}
   const gx=i/w-.5,gy=j/h-.52,vg=1-.55*(gx*gx*1.1+gy*gy*1.4),gr=((hs>>>4)%997/997-.5)*.028,dth=((hs>>>12)%256/255-.5)/255;
   D[o]=tmap(a0,n,vg,gr,dth);D[o+1]=tmap(a1,n,vg,gr,dth);D[o+2]=tmap(a2,n,vg,gr,dth);D[o+3]=255;
   if(nb===n)M[j*w+i]=1}}
  /* denoise soft shadows on the backdrop: 3x3 average over backdrop-only pixels */
  if(R>0){const S2=D.slice();for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const id=j*w+i;if(!M[id])continue;let r=0,g=0,bb=0,c=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const q=id+y*w+x;if(M[q]){const o4=q*4;r+=S2[o4];g+=S2[o4+1];bb+=S2[o4+2];c++}}const o4=id*4;D[o4]=r/c;D[o4+1]=g/c;D[o4+2]=bb/c}}
  return D;
 };
}
