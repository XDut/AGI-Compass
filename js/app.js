function update() {
  updateSliderLabels(); updateCompetition(); updateProgress(); updateRisk(); updateDefence(); updateInterventions();
}
initDefence(); initInterventions();
document.addEventListener('input',update);
$('download').onclick=exportNotes;
update();
