function capabilityIndex(growth, years) { return (1+growth)**years; }
function updateProgress() {
  const y=v('y'), g=v('g')/100, z=capabilityIndex(g,y);
  $('curve').setAttribute('points',Array.from({length:y+1},(_,i)=>`${40+550*i/y},${135-120*capabilityIndex(g,i)/Math.max(1,z)}`).join(' '));
  $('endyear').textContent=`Year ${y}`;
  $('growth').textContent=`Endpoint index: ${z.toFixed(2)}× baseline`;
}
