function initDefence() { sliders('layers',['Training safeguards','Capability constraints','Institutional resilience'],'l',[50,60,40]); }
function residualExposure(layers, sharedFailure) {
  const base=layers.reduce((n,e)=>n*(1-e),1);
  return {base, mixed:sharedFailure+(1-sharedFailure)*base};
}
function updateDefence() {
  const {base,mixed}=residualExposure([0,1,2].map(i=>v('l'+i)/100),v('f')/100);
  $('residual').textContent=`Residual exposure: ${(100*base).toFixed(1)}% without shared failure; ${(100*mixed).toFixed(1)}% with shared failure scenario.`;
}
