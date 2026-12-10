// Symmetric two-player game: each cooperating player produces a shared benefit.
function raceModel(b, s, p) {
  const r = b-p;
  return {cc:[2*s,2*s], cr:[s,s+r], rc:[s+r,s], rr:[r,r], equilibrium:s>r?'Unique equilibrium: mutual cooperation':s<r?'Unique equilibrium: mutual racing':'All pure strategy outcomes are equilibria (players indifferent)'};
}
function updateCompetition() {
  const model = raceModel(v('b'),v('s'),v('p'));
  for (const key of ['cc','cr','rc','rr']) $(key).textContent = model[key].join(', ');
  $('eq').textContent = model.equilibrium;
}
