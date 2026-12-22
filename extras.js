// Вікторини, факти, загальний пошук і обране
function startQuiz(name) {
  let number = 0, score = 0;
  const box = $('#quizCard');
  function ask() {
    if (number === QUIZ[name].length) {
      box.innerHTML = `<h3>Результат: ${score} з ${number}</h3><button>Пройти ще раз</button>`;
      box.querySelector('button').onclick = () => startQuiz(name);
      return;
    }
    const [question, right, a, b, c, why] = QUIZ[name][number];
    const options = [right, a, b, c].sort(() => Math.random() - 0.5);
    box.innerHTML = `<h3>${number + 1}. ${question}</h3>` + options.map(o => `<button class="answer">${o}</button>`).join('') + '<p></p>';
    const buttons = [...box.querySelectorAll('.answer')];
    buttons.forEach(button => button.onclick = () => {
      if (button.textContent === right) score++;
      else button.classList.add('wrong');
      buttons.forEach(x => { x.disabled = true; if (x.textContent === right) x.classList.add('correct'); });
      box.querySelector('p').innerHTML = `${why} <button>Далі</button>`;
      box.querySelector('p button').onclick = () => { number++; ask(); };
    });
  }
  ask();
}
Object.keys(QUIZ).forEach(name => {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => startQuiz(name);
  $('#topics').append(button);
});

let fact = 0;
function showFact() { $('#fact').textContent = FACTS[fact]; fact = (fact + 1) % FACTS.length; }
$('#nextFact').onclick = showFact;
showFact();

// Єдиний пошук: матеріали та текст усіх розділів
$('#find').onclick = () => {
  const dialog = $('#zoom');
  dialog.classList.remove('favoritesDialog');
  dialog.innerHTML = '<div class="searchBox"><input id="all" type="search" placeholder="Що шукати?" aria-label="Пошук по сайту"><button type="button" id="searchClose">Закрити</button><div id="hits" aria-live="polite"></div></div>';
  dialog.querySelector('.searchBox').onclick = event => event.stopPropagation();
  dialog.showModal();
  $('#searchClose').onclick = () => dialog.close();
  const input = $('#all');
  input.focus();
  const pages = { timeline: 'eras', paintings: 'paintings', about: 'about', sources: 'sources', 'book-art': 'book-art', dialog: 'dialog' };
  const addHit = (text, href) => {
    const link = document.createElement('a');
    link.textContent = text;
    link.href = href;
    link.onclick = () => dialog.close();
    $('#hits').append(link);
  };
  input.oninput = () => {
    const needle = normalizeSearchText(input.value.trim());
    $('#hits').innerHTML = '';
    if (needle.length < 2) return;
    matchingMaterials(input.value).forEach(({ index }) => addHit(DATA[index].title + ' · ' + DATA[index].author, articleUrl(DATA[index])));
    $$('main p, main h3, main summary').filter(el => pages[el.closest('main > section')?.id] && normalizeSearchText(el.textContent).includes(needle))
      .slice(0, 8).forEach(el => {
        const topic = el.closest('details[id]');
        addHit(el.textContent.slice(0, 90), '/' + pages[el.closest('main > section').id] + (topic ? '#' + topic.id : ''));
      });
    if (!$('#hits').children.length) $('#hits').textContent = 'Нічого не знайдено. Спробуйте інше слово.';
  };
  input.onkeydown = event => { if (event.key === 'Enter') $('#hits a')?.click(); };
};

function renderFavorites(statusMessage = '') {
  const dialog = $('#zoom');
  const uniqueTitles = [...new Set(saved)];
  const items = uniqueTitles.map(title => {
    const index = DATA.findIndex(item => item.title === title);
    return index < 0 ? null : { ...DATA[index], index };
  }).filter(Boolean);
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const categoryName = item => item.category === 'writer'
    ? 'Письменник'
    : item.category === 'painting' ? 'Живопис'
    : item.category === 'topic' ? 'Література й живопис' : 'Книжкова культура';
  dialog.classList.add('favoritesDialog');
  let content = '<section class="favoritesSheet" aria-labelledby="favoritesTitle">';
  content += '<header class="favoritesHeader"><p class="favoritesKicker">Особиста читацька добірка</p>';
  content += '<h2 id="favoritesTitle">Обране</h2><p class="favoritesLead">Тексти й образи, до яких хочеться повернутися.</p>';
  content += '<button class="favoritesClose" type="button" data-close-favorites aria-label="Закрити обране">×</button></header>';
  content += '<p class="favoritesStatus" role="status" aria-live="polite">' + escapeHtml(statusMessage) + '</p>';
  if (items.length) {
    content += '<div class="favoritesList">' + items.map((item, position) => {
      return '<article class="favoriteItem"><span class="favoriteNumber" aria-hidden="true">' + String(position + 1).padStart(2, '0') + '</span>' +
        '<div class="favoriteBody"><p class="favoriteMeta">' + categoryName(item) + ' <span>·</span> ' + escapeHtml(item.author) + '</p>' +
        '<h3>' + escapeHtml(item.title) + '</h3><p class="favoriteDescription">' + escapeHtml(item.description) + '</p>' +
        '<div class="favoriteActions"><a class="favoriteGo" href="' + articleUrl(item) + '">Перейти до статті <span aria-hidden="true">→</span></a>' +
        '<button class="favoriteRemove" type="button" data-remove-favorite="' + item.index + '" aria-label="Прибрати з обраного: ' + escapeHtml(item.title) + '">Прибрати</button></div></div></article>';
    }).join('') + '</div>';
  } else {
    content += '<div class="favoriteEmpty"><span class="favoriteEmptyMark" aria-hidden="true">§</span>' +
      '<p class="favoriteMeta">Ваша читацька полиця</p><h3>Тут поки вільно</h3>' +
      '<p>Зберігайте цікаві книжки, картини й авторів — вони з’являться тут разом із переходом до матеріалу.</p>' +
      '<a class="favoriteGo" href="/paintings">Переглянути матеріали <span aria-hidden="true">→</span></a></div>';
  }
  const lastTwo = items.length % 100;
  const lastDigit = items.length % 10;
  const countLabel = lastTwo >= 11 && lastTwo <= 14
    ? 'матеріалів'
    : lastDigit === 1 ? 'матеріал' : lastDigit >= 2 && lastDigit <= 4 ? 'матеріали' : 'матеріалів';
  content += '<footer class="favoritesFooter"><span>' + items.length + ' ' + countLabel + ' у добірці</span><button type="button" data-close-favorites>Готово</button></footer></section>';
  dialog.innerHTML = content;

  if (!dialog.open) dialog.showModal();
  dialog.querySelectorAll('.favoriteGo').forEach(link => {
    link.addEventListener('click', () => dialog.close());
  });
  dialog.querySelectorAll('[data-close-favorites]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.querySelectorAll('[data-remove-favorite]').forEach(button => {
    button.addEventListener('click', () => {
      const item = DATA[Number(button.dataset.removeFavorite)];
      if (!item) return;
      saved = saved.filter(title => title !== item.title);
      set('mmr_saved', saved);
      $$('[data-save]').filter(save => save.dataset.save === item.title).forEach(save => updateSaveButton(save, false));
      updateFavoriteCount();
      renderFavorites('«' + item.title + '» прибрано з обраного.');
    });
  });
}

$('#favs').onclick = () => renderFavorites();