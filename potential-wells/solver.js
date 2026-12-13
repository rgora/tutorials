/* One-dimensional finite-difference Hamiltonian. Energies: eV; lengths: Å.
   hbar²/(2 m_e) = A. Dirichlet boundaries lie in the exterior barriers. */
(function(root){
'use strict';
const A=3.80998211615486;
function makeSystem(w,b,v,n,h=.05){
 const pad=Math.ceil(Math.max(12,8*Math.sqrt(A/v))/h)*h;
 const counts=[Math.round(pad/h),Math.round(w/h)];
 const values=[v,0];
 for(let j=1;j<n;j++){counts.push(Math.round(b/h),Math.round(w/h));values.push(v,0);}
 counts.push(Math.round(pad/h));values.push(v);
 const size=counts.reduce((x,y)=>x+y,0),V=new Float64Array(size),x=new Float64Array(size),internal=new Uint8Array(size);
 let k=0;
 counts.forEach((c,j)=>{for(let q=0;q<c;q++,k++){V[k]=values[j];x[k]=(k-(size-1)/2)*h;internal[k]=(j>0&&j<counts.length-1&&j%2===0)?1:0;}});
 const B=A/(h*h),diag=Float64Array.from(V,z=>z+2*B);
 return {x,V,internal,diag,B,h,pad,w,b,v,n};
}
function sturm(diag,B,e){
 let count=0,p=diag[0]-e;if(p<0)count++;
 const b2=B*B;
 for(let i=1;i<diag.length;i++){
  if(Math.abs(p)<1e-14)p=-1e-14;
  p=diag[i]-e-b2/p;if(p<0)count++;
 }
 return count;
}
function vector(diag,B,e,index,h,previous){
 const N=diag.length,den=new Float64Array(N),rhs=new Float64Array(N);
 // A deterministic start with both parity components.
 let y=Float64Array.from({length:N},(_,i)=>Math.sin((index+1)*Math.PI*(i+1)/(N+1))+.137*Math.cos(.731*(i+1)));
 const shift=e+1e-9;
 for(let rep=0;rep<5;rep++){
  den[0]=diag[0]-shift;rhs[0]=y[0];
  for(let i=1;i<N;i++){
   if(Math.abs(den[i-1])<1e-16)den[i-1]=1e-16;
   const factor=-B/den[i-1];den[i]=diag[i]-shift+factor*B;rhs[i]=y[i]-factor*rhs[i-1];
  }
  y[N-1]=rhs[N-1]/den[N-1];
  for(let i=N-2;i>=0;i--)y[i]=(rhs[i]+B*y[i+1])/den[i];
  for(let pass=0;pass<2;pass++)for(const state of previous){
   let overlap=0;for(let i=0;i<N;i++)overlap+=y[i]*state.y[i]*h;
   for(let i=0;i<N;i++)y[i]-=overlap*state.y[i];
  }
  let norm=0;for(let i=0;i<N;i++)norm+=y[i]*y[i];norm=Math.sqrt(norm*h);
  for(let i=0;i<N;i++)y[i]/=norm;
 }
 let max=0;for(let i=0;i<N;i++)if(Math.abs(y[i])>Math.abs(y[max]))max=i;
 if(y[max]<0)for(let i=0;i<N;i++)y[i]*=-1;
 return y;
}
function solve(w=5,b=1,v=12,n=2,h=.05,limit=6){
 const s=makeSystem(w,b,v,n,h),count=Math.min(limit,sturm(s.diag,s.B,v)),states=[];
 for(let j=0;j<count;j++){
  let lo=0,hi=v;
  for(let it=0;it<55&&hi-lo>1e-11;it++){
   const mid=(hi+lo)/2;if(sturm(s.diag,s.B,mid)<=j)lo=mid;else hi=mid;
  }
  const energy=(lo+hi)/2,y=vector(s.diag,s.B,energy,j,h,states);
  let outside=0,barrier=0,residual=0;
  for(let i=0;i<y.length;i++){
   if(s.V[i]>0)outside+=y[i]*y[i]*h;
   if(s.internal[i])barrier+=y[i]*y[i]*h;
   const r=(s.diag[i]-energy)*y[i]-s.B*((y[i-1]||0)+(y[i+1]||0));residual+=r*r*h;
  }
  states.push({energy,y,outside,barrier,residual:Math.sqrt(residual)});
 }
 return {...s,states,totalBound:sturm(s.diag,s.B,v)};
}
function singleExact(w,v){
 const z0=w/2*Math.sqrt(v/A);let lo=0,hi=Math.min(z0,Math.PI/2);
 for(let i=0;i<70;i++){const z=(lo+hi)/2;if(z+Math.asin(Math.min(1,z/z0))>Math.PI/2)hi=z;else lo=z;}
 return A*Math.pow((lo+hi)/w,2);
}
// Equal-weight superposition. Choose the relative sign to localise at left at t=0.
function packet(s,u){
 if(s.n!==2||s.states.length<2)throw new Error('Two bound states in two wells are required');
 const a=s.states[0].y,b=s.states[1].y;
 let overlap=0;for(let i=0;i<a.length;i++)if(s.x[i]<0)overlap+=a[i]*b[i]*s.h;
 const sign=overlap>=0?1:-1,theta=Math.PI*u,density=new Float64Array(a.length);
 let left=0,right=0,barrier=0;
 for(let i=0;i<a.length;i++){
  const d=Math.max(0,(a[i]*a[i]+b[i]*b[i]+2*sign*a[i]*b[i]*Math.cos(theta))/2);
  density[i]=d;const prob=d*s.h;
  if(s.x[i]<0)left+=prob;else if(s.x[i]>0)right+=prob;else{left+=prob/2;right+=prob/2;}
  if(s.internal[i])barrier+=prob;
 }
 const gap=s.states[1].energy-s.states[0].energy;
 // Discrete probability current on the link crossing the centre, consistent with H.
 const i=s.x.findIndex(x=>x>=0)-1;
 const current=A/(.6582119569*s.h)*sign*(b[i]*a[i+1]-a[i]*b[i+1])*Math.sin(theta);
 return {density,left,right,barrier,current,transfer:4.135667696/(2*gap),sign};
}
const api={A,solve,singleExact,packet};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Wells=api;
})(typeof globalThis!=='undefined'?globalThis:this);
