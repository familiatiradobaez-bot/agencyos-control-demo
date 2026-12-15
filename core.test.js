const {test}=require('node:test');
const a=require('node:assert/strict');
const {steps,next}=require('./core');
test('a mission advances in order and closes after review',()=>{
 let rev=0;for(let i=0;i<3;i++) rev=next(rev,i);
 a.equal(rev,3);a.equal(steps[rev].status,'Completed');
});
test('stale and terminal revisions do not advance',()=>{
 a.equal(next(2,1),2);a.equal(next(3,3),3);
});
