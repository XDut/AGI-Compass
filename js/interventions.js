const interventions=[['Independent evaluations',5,4,3],['Safety standards and audits',4,4,3],['International coordination',5,2,4],['Human oversight research',5,3,4]];
function initInterventions() { sliders('weights',['Importance','Feasibility','Neglectedness'],'w',[50,30,20]); }
function rankInterventions(weights) {
  const sum=weights.reduce((a,b)=>a+b,0);
  return interventions.map(([n,...scores])=>({n,scores,score:sum?scores.reduce((a,b,i)=>a+b*weights[i],0)/sum:null})).sort((a,b)=>b.score-a.score);
}
function updateInterventions() {
  $('ranking').innerHTML=rankInterventions([0,1,2].map(i=>v('w'+i))).map(x=>`<tr><td>${x.n}</td><td>${x.scores.join(' / ')}</td><td>${x.score===null?'Set weights':x.score.toFixed(2)}</td></tr>`).join('');
}
