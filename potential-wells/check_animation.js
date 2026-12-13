const assert=require('node:assert/strict'),W=require('./solver.js');
let normError=0,swapError=0,continuityError=0;
for(const args of [[5,1,12,2],[2,.25,.5,2],[12,6,30,2],[5,1.25,12,2]]){
 const s=W.solve(...args);if(s.states.length<2)continue;
 const p0=W.packet(s,0),p1=W.packet(s,1),p2=W.packet(s,2);
 for(const u of [0,.25,.5,.75,1,1.5,2]){
  const p=W.packet(s,u);normError=Math.max(normError,Math.abs(p.left+p.right-1));
  assert(Math.min(...p.density)>=0);assert(p.barrier>=0&&p.barrier<=1);
 }
 swapError=Math.max(swapError,Math.abs(p0.left-p1.right),Math.abs(p0.left-p2.left));
 const u=.4,du=1e-4,p=W.packet(s,u),before=W.packet(s,u-du),after=W.packet(s,u+du);
 const flow=-(after.left-before.left)/(2*du*p.transfer);
 continuityError=Math.max(continuityError,Math.abs(flow-p.current));
 assert(p0.left>=p0.right);assert(p1.right>=p1.left);
}
assert(normError<1e-10);assert(swapError<1e-8);assert(continuityError<1e-8);
console.log({normError,swapError,continuityError});
