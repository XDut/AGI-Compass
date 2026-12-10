const risks = [
  'Concern: decision-making authority may become concentrated. Examine accountability, competition and public oversight.',
  'Concern: institutions may become dependent on AI while human agency weakens. Examine reversibility and meaningful human control.',
  'Concern: human supervisors may not reliably judge advanced AI outputs. Examine independent evaluation, uncertainty reporting and oversight quality.'
];
function updateRisk() { $('riskText').textContent=risks[$('riskChoice').selectedIndex]; }
