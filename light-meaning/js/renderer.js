/* Physically based relighting of a photo: the pepper meme.
   The photo is turned into a colour map plus a surface (height + normal) map, then lit like a real object:
   area light with inverse-square falloff, Lambert shading, glossy highlights, ray-marched soft shadows
   (on itself and on the wall), camera white balance fixed at 5600 K, film vignette and grain.
   Runs on the main thread and inside a Web Worker. Call R.set(asset) once with the decoded maps. */
function RENDERER(){
 const U=.22,BZ=-1.5,C=[0,.2,0];
 /* where the photo sits in the scene (scene units, 1 unit = 22 cm) */
 const SZ=1.62,X0=-SZ/2,Y0=.2+SZ/2,T=.52;
 let A=null;
 const norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]};
 const raw=k=>{const t=k/100;let r,g,b;if(t<=66){r=255;g=99.4708025861*Math.log(t)-161.1195681661}else{r=329.698727446*Math.pow(t-60,-.1332047592);g=288.1221695283*Math.pow(t-60,-.0755148492)}if(t>=66)b=255;else if(t<=19)b=0;else b=138.5177312231*Math.log(t-10)-305.0447927307;return [r,g,b].map(v=>Math.min(255,Math.max(0,v))/255)};
 const W0=raw(5600);
 const kcol=k=>{const c=raw(k).map((v,i)=>v/W0[i]);const l=.2126*c[0]+.7152*c[1]+.0722*c[2];return c.map(v=>v/l)};
 /* is the segment from q to q+d*t (t in 0..1) blocked by the object? slab test on the box, then march a coarse max-height grid */
 const blocked=(qx,qy,qz,dx,dy,dz,jit)=>{
  if(!A)return false;
  let t0=1e-3,t1=1;
  if(Math.abs(dx)<1e-9){if(qx<X0||qx>X0+SZ)return false}else{let a=(X0-qx)/dx,b=(X0+SZ-qx)/dx;if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b}
  if(Math.abs(dy)<1e-9){if(qy<Y0-SZ||qy>Y0)return false}else{let a=(Y0-SZ-qy)/dy,b=(Y0-qy)/dy;if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b}
  if(Math.abs(dz)<1e-9){if(qz<-T*.8||qz>T)return false}else{let a=(-T*.8-qz)/dz,b=(T-qz)/dz;if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b}
  if(t0>=t1)return false;
  const G=A.N,hg=A.h,gs=G/SZ,len=Math.sqrt(dx*dx+dy*dy)*(96/SZ)*(t1-t0),K=Math.max(4,Math.min(10,Math.ceil(len*1.1))),st=(t1-t0)/K;
  for(let k=0;k<K;k++){const t=t0+(k+jit)*st,z=qz+dz*t,gu=((qx+dx*t-X0)*gs)|0,gv=((Y0-qy-dy*t)*gs)|0;if(gu<0||gv<0||gu>=G||gv>=G)continue;const hh=hg[gv*G+gu];if(hh>0&&z<hh*T-.012&&z>-hh*T*.8)return true}
  return false};
 /* filmic tone curve as a lookup table */
 const TL=new Float32Array(4097);for(let i=0;i<=4096;i++)TL[i]=Math.pow(1-Math.exp(-1.6*i/512),.85);
 const tmap=(l,n,vg,gr,dth)=>{const x=l/n*512,ix=x>=4096?4096:x|0;return Math.max(0,Math.min(255,(TL[ix]*vg+gr+dth)*255+.5))};
 const R=function(p,w,h,n){
  const D=new Uint8ClampedArray(w*h*4);
  const ar=p.az*Math.PI/180,er=p.el*Math.PI/180;
  const L=[Math.sin(ar)*Math.cos(er),Math.sin(er),Math.cos(ar)*Math.cos(er)];
  const dist=p.d/U,LP=[C[0]+L[0]*dist,C[1]+L[1]*dist,C[2]+L[2]*dist];
  const up=Math.abs(L[1])>.9?[1,0,0]:[0,1,0];
  const u=norm([L[1]*up[2]-L[2]*up[1],L[2]*up[0]-L[0]*up[2],L[0]*up[1]-L[1]*up[0]]);
  const v=[L[1]*u[2]-L[2]*u[1],L[2]*u[0]-L[0]*u[2],L[0]*u[1]-L[1]*u[0]];
  const RS=p.size<.03?0:(.015+p.size*.55)/U,SR=[],OX=[],OY=[];
  const CS=[],SN=[];for(let i=0;i<n;i++){SR.push(Math.sqrt((i+.5)/n)*RS);OX.push((i+.5)/n);OY.push((i*.7548776662+.5)%1);CS.push(Math.cos(i*2.39996));SN.push(Math.sin(i*2.39996))}
  const kc=kcol(p.k),fc=kc.map(x=>(x+1)/2),rc=kcol(p.rimK||p.k),bc=kc.map(x=>x*.5+.5);
  const KL=p.pw*2.25/(U*U),kl=p.pw*(1.5/p.d)**2,sg=p.az>=0?1:-1;
  const LF=norm([-sg*.35,.15,1]),LR=norm([-sg*.55,.45,-.7]);
  const fE=p.fill*kl,rE=p.rim*2.4,bE=p.bg*.9;
  const Sc=Math.min(w/2.2,h/2.75),cx=w/2,cy=h*.55;
  const M=new Uint8Array(w*h),N=A?A.N:1;
  const iS=N/SZ;
  /* surface at (x,y): writes into S = [bg, pz, nx, ny, nz, r, g, b, ks] */
  const S=new Float64Array(9);
  const surf=(x,y)=>{const uu=((x-X0)*iS)|0,vv=((Y0-y)*iS)|0;let hh=0,id=0;if(A&&uu>=0&&vv>=0&&uu<N&&vv<N){id=vv*N+uu;hh=A.h[id]}
   if(hh<=0){S[0]=1;S[1]=BZ;S[2]=0;S[3]=0;S[4]=1;S[5]=S[6]=S[7]=.52;S[8]=0}
   else{S[0]=0;S[1]=hh*T;S[2]=A.nx[id];S[3]=A.ny[id];S[4]=A.nz[id];S[5]=A.r[id];S[6]=A.g[id];S[7]=A.b[id];S[8]=.32}};
  /* light that doesn't need area sampling: fill, rim, backdrop glow, fill highlight. Returns via F = [r,g,b] (already multiplied by albedo) */
  const F=new Float64Array(3);
  const soft=(x,y)=>{const bg=S[0],nx=S[2],ny=S[3],nz=S[4];
   const ef=fE*Math.max(0,(nx*LF[0]+ny*LF[1]+nz*LF[2]+.3)/1.3)*(bg?.6:1);
   const erim=bg?0:rE*Math.pow(Math.max(0,nx*LR[0]+ny*LR[1]+nz*LR[2]),1.5);
   const eb=bg?bE*Math.exp(-(x*x+(y-.25)*(y-.25))/1.8):0;
   const fs=bg?0:S[8]*.5*Math.pow(Math.max(0,nz*.9+ny*.1),21)*ef;
   for(let c=0;c<3;c++)F[c]=S[5+c]*(rc[c]*erim+fc[c]*ef+bc[c]*eb+.014)+fc[c]*fs};
  /* direct key light for one area-light sample: returns [diffuse irradiance, specular] via E */
  const E=new Float64Array(2);
  const key=(x,y,s,cr,sr,jit)=>{const nx=S[2],ny=S[3],nz=S[4],qx=x+nx*2e-3,qy=y+ny*2e-3,qz=S[1]+nz*2e-3;
   const sa=SR[s]*(CS[s]*cr-SN[s]*sr),sb=SR[s]*(SN[s]*cr+CS[s]*sr);
   const dx=LP[0]+u[0]*sa+v[0]*sb-qx,dy=LP[1]+u[1]*sa+v[1]*sb-qy,dz=LP[2]+u[2]*sa+v[2]*sb-qz,r2=dx*dx+dy*dy+dz*dz,il=1/Math.sqrt(r2),c=(nx*dx+ny*dy+nz*dz)*il;
   E[0]=0;E[1]=0;
   if(c>0&&!blocked(qx,qy,qz,dx,dy,dz,(jit+s*.618)%1)){E[0]=c/r2*KL;if(S[8]){const hx=dx*il,hy=dy*il,hz=dz*il+1,nh=(nx*hx+ny*hy+nz*hz)/Math.sqrt(hx*hx+hy*hy+hz*hz);if(nh>.84){const p2=nh*nh,p4=p2*p2,p8=p4*p4,p16=p8*p8,p32=p16*p16;E[1]=S[8]*p32*p8*p2*E[0]*1.6}}}};
  const inside=(x,y)=>{const uu=((x-X0)*iS)|0,vv=((Y0-y)*iS)|0;return A&&uu>=0&&vv>=0&&uu<N&&vv<N&&A.h[vv*N+uu]>0?1:0};
  let o=0;
  for(let j=0;j<h;j++){for(let i=0;i<w;i++,o+=4){
   const hs=(((i*2654435761)^(j*40503))>>>0),rot=(hs%4096)/4096*6.2832,cr=Math.cos(rot),sr=Math.sin(rot),jit=((hs>>>8)%1024)/1024;
   const xa=(i-cx)/Sc,xb=(i+1-cx)/Sc,ya=(cy-j)/Sc,yb=(cy-j-1)/Sc;
   const k0=inside(xa,ya),edge=k0!==inside(xb,ya)||k0!==inside(xa,yb)||k0!==inside(xb,yb);
   let a0=0,a1=0,a2=0,nb=0;
   if(!edge){const x=(i+.5-cx)/Sc,y=(cy-j-.5)/Sc;surf(x,y);soft(x,y);let d=0,sp=0;
    for(let s=0;s<n;s++){key(x,y,s,cr,sr,jit);d+=E[0];sp+=E[1]}
    a0=S[5]*kc[0]*d+kc[0]*sp+F[0]*n;a1=S[6]*kc[1]*d+kc[1]*sp+F[1]*n;a2=S[7]*kc[2]*d+kc[2]*sp+F[2]*n;if(S[0])nb=n}
   else for(let s=0;s<n;s++){const x=(i+OX[s]-cx)/Sc,y=(cy-j-OY[s])/Sc;surf(x,y);soft(x,y);key(x,y,s,cr,sr,jit);if(S[0])nb++;
    a0+=S[5]*kc[0]*E[0]+kc[0]*E[1]+F[0];a1+=S[6]*kc[1]*E[0]+kc[1]*E[1]+F[1];a2+=S[7]*kc[2]*E[0]+kc[2]*E[1]+F[2]}
   const gx=i/w-.5,gy=j/h-.52,vg=1-.55*(gx*gx*1.1+gy*gy*1.4),gr=((hs>>>4)%997/997-.5)*.028,dth=((hs>>>12)%256/255-.5)/255;
   D[o]=tmap(a0,n,vg,gr,dth);D[o+1]=tmap(a1,n,vg,gr,dth);D[o+2]=tmap(a2,n,vg,gr,dth);D[o+3]=255;
   if(nb===n)M[j*w+i]=1}}
  /* denoise soft shadows on the backdrop: 3x3 average over backdrop-only pixels */
  if(RS>0){const S2=D.slice();for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const id=j*w+i;if(!M[id])continue;let r=0,g=0,bb=0,c=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const q=id+y*w+x;if(M[q]){const o4=q*4;r+=S2[o4];g+=S2[o4+1];bb+=S2[o4+2];c++}}const o4=id*4;D[o4]=r/c;D[o4+1]=g/c;D[o4+2]=bb/c}}
  return D;
 };
 /* asset: {N, a: RGBA bytes of the colour map, b: RGBA bytes of the surface map} */
 R.set=as=>{const N=as.N,n=N*N,r=new Float32Array(n),g=new Float32Array(n),b=new Float32Array(n),hh=new Float32Array(n),nx=new Float32Array(n),ny=new Float32Array(n),nz=new Float32Array(n);
  const lin=c=>Math.pow(c/255,1.9)*1.15;
  for(let i=0;i<n;i++){const o=i*4;r[i]=lin(as.a[o]);g[i]=lin(as.a[o+1]);b[i]=lin(as.a[o+2]);
   const x=as.b[o]/127.5-1,y=as.b[o+1]/127.5-1,z=Math.sqrt(Math.max(0,1-x*x-y*y));nx[i]=x;ny[i]=y;nz[i]=z;hh[i]=as.b[o+2]?Math.max(.004,(as.b[o+2]-1)/254):0}
  const G=96,hg=new Float32Array(G*G),f=N/G;
  for(let v=0;v<N;v++)for(let u=0;u<N;u++){const q=((v/f)|0)*G+((u/f)|0);if(hh[v*N+u]>hg[q])hg[q]=hh[v*N+u]}
  /* only count cells that are mostly filled, so the stem and edges don't cast oversized shadows */
  A={N,r,g,b,h:hh,nx,ny,nz,G,hg}};
 return R;
}
