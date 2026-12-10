const $ = id => document.getElementById(id);
const v = id => Number($(id).value);
function sliders(target, names, prefix, values) {
  $(target).innerHTML = names.map((n,i) => `<label>${n} <output id="${prefix+i}V"></output><input id="${prefix+i}" type="range" min="0" max="100" value="${values[i]}"></label>`).join('');
}
function updateSliderLabels() {
  document.querySelectorAll('input[type=range]').forEach(x => $(x.id+'V').textContent = x.value);
}
