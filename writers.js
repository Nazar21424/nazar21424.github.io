// Картки, фільтри, сторінка автора та порівняння.
// Масив DATA і функції card, fig, load беруться з app.js.
const authors = DATA.filter(item => item.category === 'writer');
const country = a => a.author.split(' · ')[0];
const movement = a => a.author.split(' · ')[1];

// Заповнює випадний список унікальними значеннями
function fillSelect(id, label, values) {
  const options = [...new Set(values)].map(v => `<option>${v}</option>`).join('');
  $(id).innerHTML = (label ? `<option value="">${label}</option>` : '') + options;
}

// Показує лише тих авторів, які проходять пошук і всі фільтри
function renderWriters() {
  const text = $('#q').value.toLowerCase();
  const found = authors.filter(a => {
    const info = WRITERS[a.title];
    const all = `${a.title} ${a.author} ${a.description} ${info.biography}`.toLowerCase();
    return all.includes(text)
      && (!$('#fCountry').value || country(a) === $('#fCountry').value)
      && (!$('#fEra').value || info.era === $('#fEra').value)
      && (!$('#fMove').value || movement(a) === $('#fMove').value);
  });
  show('#people', found.map(a => card(a, DATA.indexOf(a)) +'').join('') || '<p>Нікого не знайдено.</p>');
}

// Порівняння двох авторів
function compareWriters() {
  $('#compare').innerHTML = [$('#c1').value, $('#c2').value].map(name => {
    const a = authors.find(x => x.title === name), info = WRITERS[name];
    return `<div><h3>${name}</h3><p>${a.author}, ${info.era}</p><p>${info.biography}</p><p>${a.description}</p><p>${info.style}</p></div>`;
  }).join('');
}

fillSelect('#fCountry', 'Усі країни', authors.map(country));
fillSelect('#fEra', 'Усі епохи', authors.map(a => WRITERS[a.title].era));
fillSelect('#fMove', 'Усі напрями', authors.map(movement));
['#c1', '#c2'].forEach(id => fillSelect(id, '', authors.map(a => a.title)));
$('#c2').selectedIndex = 1;

$('#q').oninput = renderWriters;
['#fCountry', '#fEra', '#fMove'].forEach(id => $(id).onchange = renderWriters);
$('#c1').onchange = $('#c2').onchange = compareWriters;

// Блоки «Українська» і «Зарубіжна» на головній
$$('[data-f]').forEach(link => link.onclick = () => {
  const foreign = link.dataset.f === 'foreign';
  $('#q').value = '';
  renderWriters();
  if (foreign) $$('#people article').forEach(el => el.hidden = el.querySelector('small').textContent.startsWith('Україна'));
  else { $('#fCountry').value = 'Україна'; renderWriters(); }
});
renderWriters();
compareWriters();
