(function(root){
const steps=[
  {status:"Ready to assign", action:"Assign to Dev", event:"Demo initialized. No mission has run."},
  {status:"In progress",action:"Submit sample evidence",event:"Owner assigned the sample mission to Dev."},
  {status:"Awaiting review",action:"Approve as Jefatura",event:"Dev recorded sample test output and a build reference."},
  {status:"Completed",action:"Mission complete",event:"Jefatura verified the sample evidence and closed revision 3."}
];
function next(stage, expectedRevision) {
  if (!Number.isInteger(stage) || stage<0 || stage>=3 || stage!==expectedRevision) return stage;
  return stage+1;
}
const api={steps,next,fixture:"agencyos-demo:update:v20"};
if(typeof module==="object") module.exports=api;
else root.demoCore=api;
})(globalThis);
