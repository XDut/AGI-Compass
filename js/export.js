function exportNotes() {
  const t=['AGI Compass research notes','Illustrative assumptions only',...Array.from(document.querySelectorAll('input[type=range]'),x=>x.parentElement.firstChild.textContent.trim()+': '+x.value),$('eq').textContent,$('growth').textContent,$('riskChoice').value,$('evidence').value,$('residual').textContent,$('ranking').innerText,$('plan').value].join('\n');
  const u=URL.createObjectURL(new Blob([t],{type:'text/plain'})), a=document.createElement('a');
  a.href=u; a.download='agi-compass-notes.txt'; a.click();
  setTimeout(()=>URL.revokeObjectURL(u),1000);
}
