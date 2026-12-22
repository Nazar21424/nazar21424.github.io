const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));let saved=get('mmr_saved',[]);
let toastTimer;
function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 2500);
}
const bookmarkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h10a1 1 0 0 1 1 1v14l-6-3.5-6 3.5v-14a1 1 0 0 1 1-1Z"/></svg>';
function saveButton(title) {
  const isSaved = saved.includes(title);
  return `<button class="saveButton${isSaved ? ' is-saved' : ''}" type="button" data-save="${title}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Прибрати з обраного' : 'Додати до обраного'}: ${title}" title="${isSaved ? 'Прибрати з обраного' : 'Додати до обраного'}">${bookmarkIcon}<span>${isSaved ? 'Збережено' : 'Зберегти'}</span></button>`;
}
function updateSaveButton(button, isSaved) {
  const title = button.dataset.save;
  button.classList.toggle('is-saved', isSaved);
  button.setAttribute('aria-pressed', String(isSaved));
  button.setAttribute('aria-label', `${isSaved ? 'Прибрати з обраного' : 'Додати до обраного'}: ${title}`);
  button.title = isSaved ? 'Прибрати з обраного' : 'Додати до обраного';
  button.innerHTML = `${bookmarkIcon}<span>${isSaved ? 'Збережено' : 'Зберегти'}</span>`;
}
function updateFavoriteCount() {
  const button = $('#favs');
  if (!button) return;
  const count = new Set(saved).size;
  button.innerHTML = `${bookmarkIcon}<span class="favoriteCount" aria-hidden="true"${count ? '' : ' hidden'}>${count}</span>`;
  button.setAttribute('aria-label', `Обране, ${count} ${count === 1 ? 'матеріал' : 'матеріалів'}`);
  button.title = count ? `Обране: ${count}` : 'Обране';
}
const DATA=[{"title":"Тарас Шевченко","author":"Україна · романтизм","year":"1814–1861","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Taras_Shevchenko","description":"«Кобзар», «Гайдамаки». Поєднав народнопісенну мову з темою свободи й гідності.","category":"writer"},{"title":"Іван Франко","author":"Україна · реалізм","year":"1856–1916","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Ivan_Franko","description":"«Захар Беркут», «Мойсей». Прозаїк, поет і вчений, що розширив жанрові межі літератури.","category":"writer"},{"title":"Леся Українка","author":"Україна · модернізм","year":"1871–1913","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Lesya_Ukrainka","description":"«Лісова пісня», «Камінний господар». Створила інтелектуальну драму зі світовими сюжетами.","category":"writer"},{"title":"Ольга Кобилянська","author":"Україна · модернізм","year":"1863–1942","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Olha_Kobylianska","description":"«Земля», «Царівна». Психологічна проза про вибір і внутрішню свободу жінки.","category":"writer"},{"title":"Михайло Коцюбинський","author":"Україна · імпресіонізм","year":"1864–1913","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Mykhailo_Kotsiubynsky","description":"«Intermezzo», «Тіні забутих предків». Передавав стан душі через колір і звук.","category":"writer"},{"title":"Іван Нечуй-Левицький","author":"Україна · реалізм","year":"1838–1918","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Ivan_Nechuy-Levytsky","description":"«Кайдашева сім’я», «Микола Джеря». Майстер побутової деталі й живої мови.","category":"writer"},{"title":"Василь Стефаник","author":"Україна · експресіонізм","year":"1871–1936","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Vasyl_Stefanyk","description":"«Камінний хрест», «Новина». Стисла новела великої емоційної напруги.","category":"writer"},{"title":"Ліна Костенко","author":"Україна · шістдесятництво","year":"нар. 1930","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Lina_Kostenko","description":"«Маруся Чурай», «Берестечко». Осмислює історію, пам’ять і відповідальність митця.","category":"writer"},{"title":"Вільям Шекспір","author":"Англія · Відродження","year":"1564–1616","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/William_Shakespeare","description":"«Гамлет», «Ромео і Джульєтта». Складні характери та поетична драма.","category":"writer"},{"title":"Джейн Остін","author":"Англія · реалізм","year":"1775–1817","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Jane_Austen","description":"«Гордість і упередження», «Емма». Іронія та точний аналіз суспільних умовностей.","category":"writer"},{"title":"Чарльз Дікенс","author":"Англія · реалізм","year":"1812–1870","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Charles_Dickens","description":"«Олівер Твіст», «Великі сподівання». Соціальний роман із яскравими персонажами.","category":"writer"},{"title":"Віктор Гюго","author":"Франція · романтизм","year":"1802–1885","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Victor_Hugo","description":"«Собор Паризької Богоматері», «Знедолені». Контраст і гуманістичний пафос.","category":"writer"},{"title":"Йоганн Вольфганг Ґете","author":"Німеччина · веймарський класицизм","year":"1749–1832","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Johann_Wolfgang_von_Goethe","description":"«Фауст», «Страждання молодого Вертера». Від «Бурі й натиску» до класики.","category":"writer"},{"title":"Франц Кафка","author":"Австро-Угорщина · модернізм","year":"1883–1924","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Franz_Kafka","description":"«Перевтілення», «Процес». Абсурд і відчуження, викладені спокійною мовою.","category":"writer"},{"title":"Вірджинія Вулф","author":"Англія · модернізм","year":"1882–1941","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Virginia_Woolf","description":"«Місіс Деллоуей», «До маяка». Потік свідомості й суб’єктивний час.","category":"writer"},{"title":"Мона Ліза","author":"Леонардо да Вінчі","year":"бл. 1503–1519","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Mona_Lisa","description":"Сфумато і мінлива усмішка.","category":"painting"},{"title":"Зоряна ніч","author":"Вінсент ван Гог","year":"1889","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/The_Starry_Night","description":"Вихровий мазок перетворює небо на переживання.","category":"painting"},{"title":"Дівчина з перловою сережкою","author":"Ян Вермер","year":"бл. 1665","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Girl_with_a_Pearl_Earring","description":"Надихнула однойменний роман Трейсі Шевальє.","category":"painting"},{"title":"Народження Венери","author":"Сандро Боттічеллі","year":"бл. 1485","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/The_Birth_of_Venus","description":"Античний міф у мові Відродження.","category":"painting"},{"title":"Офелія","author":"Джон Еверетт Мілле","year":"1851–1852","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Ophelia_(painting)","description":"Живописне прочитання «Гамлета».","category":"painting"},{"title":"Леді з Шалот","author":"Джон Вільям Вотергаус","year":"1888","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/The_Lady_of_Shalott_(painting)","description":"За поемою Альфреда Теннісона.","category":"painting"},{"title":"Свобода, що веде народ","author":"Ежен Делакруа","year":"1830","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Liberty_Leading_the_People","description":"Романтичний образ революції.","category":"painting"},{"title":"Мандрівник над морем туману","author":"Каспар Давид Фрідріх","year":"бл. 1818","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Wanderer_above_the_Sea_of_Fog","description":"Самотня людина перед безмежжям.","category":"painting"},{"title":"Крик","author":"Едвард Мунк","year":"1893","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/The_Scream","description":"Знаковий образ тривоги модерної людини.","category":"painting"},{"title":"Alice’s Adventures in Wonderland","author":"Льюїс Керрол; іл. Джон Тенніел","year":"1865","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Alice's_Adventures_in_Wonderland","description":"Гравюри задали впізнаваний образ героїні.","category":"book"},{"title":"Through the Looking-Glass","author":"Льюїс Керрол; іл. Джон Тенніел","year":"1871","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Through_the_Looking-Glass","description":"Ілюстрація веде гру з віддзеркаленням.","category":"book"},{"title":"Winnie-the-Pooh","author":"А. А. Мілн; іл. Ернест Шепард","year":"1926","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Winnie-the-Pooh_(book)","description":"Легка лінія й повітря на сторінці.","category":"book"},{"title":"The Wind in the Willows","author":"Кеннет Грем","year":"1908","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/The_Wind_in_the_Willows","description":"Приклад оформлення класики для дітей.","category":"book"},{"title":"A Christmas Carol","author":"Чарльз Дікенс; іл. Джон Ліч","year":"1843","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/A_Christmas_Carol","description":"Обкладинка й ілюстрації як святковий подарунок.","category":"book"},{"title":"The Great Gatsby","author":"Ф. С. Фіцджеральд; обкл. Френсіс Кугат","year":"1925","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/The_Great_Gatsby","description":"Очі над нічним містом стали частиною міфу роману.","category":"book"},{"title":"The Wonderful Wizard of Oz","author":"Л. Ф. Баум; іл. В. В. Денслоу","year":"1900","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/The_Wonderful_Wizard_of_Oz","description":"Колір структурує мандрівку.","category":"book"},{"title":"Peter Pan in Kensington Gardens","author":"Дж. М. Баррі; іл. Артур Рекхем","year":"1906","imageUrl":"","sourceUrl":"https://en.wikipedia.org/wiki/Peter_Pan_in_Kensington_Gardens","description":"М’які тони й казкові деталі.","category":"book"}];
DATA.push(...EXTRA_BOOKS);
const slugMap = { 'а':'a','б':'b','в':'v','г':'h','ґ':'g','д':'d','е':'e','є':'ye','ж':'zh','з':'z','и':'y','і':'i','ї':'yi','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'shch','ь':'','ю':'yu','я':'ya' };
function materialSlug(value) {
  return [...String(value).toLowerCase().normalize('NFC')].map(char => slugMap[char] ?? char.normalize('NFD').replace(/\p{M}/gu, '')).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function articleUrl(item) { return '/material/' + materialSlug(item.title); }
DATA.forEach(item => {
  if (WIKI[item.title]) item.wiki = WIKI[item.title];
  const media = MEDIA[item.title];
  if (media) {
    if (media.imageUrl && media.sourceUrl) item.imageSourceUrl = media.sourceUrl;
    Object.assign(item, media);
  }
  const sources = MATERIAL_SOURCES[item.title];
  if (sources?.length) {
    if ((item.sourceUrl || '').includes('wikipedia.org/wiki/')) item.wiki = decodeURIComponent(item.sourceUrl.split('/wiki/')[1]);
    item.sources = sources;
    item.sourceUrl = sources[0].url;
  } else {
    item.sources = [{ label: 'Матеріал для довідки', url: item.sourceUrl }];
  }
});
updateFavoriteCount();
const NA='<span class="na">Зображення тимчасово недоступне</span>';
const fig=i=>`<figure data-i="${i}">${NA}</figure>`;
const card=(x,i)=>`<article class="${x.category}" id="item-${i}">${fig(i)}<h3>${x.title}</h3><small>${x.author}, ${x.year}</small><p>${x.description}</p><div class="cardActions"><a href="${x.sourceUrl}" target="_blank" rel="noopener noreferrer">Джерело</a><a class="readMaterial" href="${articleUrl(x)}" aria-label="Читати матеріал: ${x.title}">Читати матеріал <span aria-hidden="true">→</span></a>${saveButton(x.title)}</div></article>`;
const list=(c,q='')=>DATA.map((x,i)=>x.category===c&&(q==='foreign'?!x.author.startsWith('Україна'):(x.title+x.author+x.description).toLowerCase().includes(q.toLowerCase()))?card(x,i):'').join('');
async function load(el) {
  const item = DATA[el.dataset.i];
  if (!item) return;
  try {
    const local = window.LOCAL_IMAGES?.[item.title] || window.LOCAL_IMAGES?.[item.imageUrl];
    if (!local && !item.imageUrl) {
      if (!item.wiki) return;
      const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${item.wiki}`);
      if (!response.ok) return;
      const page = await response.json();
      item.imageUrl = page.thumbnail?.source || '';
      item.imageSourceUrl ||= page.content_urls?.desktop?.page || '';
    }
    if (!local && !item.imageUrl) return;

    const image = new Image();
    const caption = el.querySelector('figcaption');
    const placeholder = el.querySelector('.na');
    image.alt = item.imageAlt || `${item.title} — ${item.author}`;
    image.loading = el.matches('[data-hero]') ? 'eager' : 'lazy';
    image.fetchPriority = el.matches('[data-hero]') ? 'high' : 'auto';
    image.decoding = 'async';
    image.onload = () => {
      placeholder?.remove();
      if (caption && item.imageSourceUrl && caption.textContent.includes('Ілюстрація до матеріалу')) {
        caption.innerHTML = `Зображення: <a href="${item.imageSourceUrl}" target="_blank" rel="noopener noreferrer">сторінка зображення</a>.`;
      }
      if (el.classList.contains('materialFigure')) {
        const socialImage = document.querySelector('meta[property="og:image"]');
        if (socialImage) socialImage.content = image.src;
      }
    };
    let triedBackup = false;
    image.onerror = async () => {
      // Якщо локального файлу немає, пробуємо посилання з інтернету
      if (local && item.imageUrl && image.getAttribute('src') === local) { image.src = item.imageUrl; return; }
      // Запасний варіант: ілюстрація з Вікіпедії; якщо й вона недоступна, лишається підпис-заглушка
      if (!triedBackup && item.wiki) {
        triedBackup = true;
        try {
          const page = await (await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${item.wiki}`)).json();
          if (page.thumbnail?.source) { image.loading = 'eager'; image.src = page.thumbnail.source; return; }
        } catch {}
      }
      image.remove();
    };
    el.insertBefore(image, caption || null);
    image.src = local || item.imageUrl;
  } catch {}
}
const show=(id,html)=>{$(id).innerHTML=html;$$(id+' figure').forEach(load)};
show('#people',list('writer'));show('#art',list('painting'));show('#books',list('book'));
const hero=$('[data-hero]');if(hero){hero.dataset.i=DATA.findIndex(x=>x.title==='Офелія');const caption=hero.querySelector('figcaption');hero.innerHTML=NA;if(caption)hero.append(caption);load(hero);}
const searchEscape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const normalizeSearchText = value => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase();
const searchCategory = { writer: 'Письменник', painting: 'Живопис', book: 'Книжкова культура', topic: 'Діалог мистецтв' };
function matchingMaterials(query) {
  const needle = normalizeSearchText(query.trim());
  if (!needle) return [];
  return DATA.map((item, index) => {
    const topicText = item.topicId ? document.getElementById(item.topicId)?.textContent || '' : '';
    const aliases = item.topicId === 'keats' ? 'John Keats Ode on a Grecian Urn' : '';
    const text = normalizeSearchText([item.title, item.author, item.year, item.description, topicText, aliases].join(' '));
    const title = normalizeSearchText(item.title);
    const rank = title === needle ? 0 : title.startsWith(needle) ? 1 : title.includes(needle) ? 2 : normalizeSearchText(item.author).includes(needle) ? 3 : 4;
    return { item, index, text, rank };
  }).filter(entry => entry.text.includes(needle)).sort((a, b) => a.rank - b.rank || a.index - b.index).slice(0, 6);
}
let activeSearchOption = -1;
function closeSearchSuggestions() {
  const input = $('#q'), panel = $('#searchSuggestions');
  if (!input || !panel) return;
  panel.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
  activeSearchOption = -1;
}
function setActiveSearchOption(index) {
  const input = $('#q'), panel = $('#searchSuggestions');
  const options = panel ? [...panel.querySelectorAll('[role="option"]')] : [];
  if (!input || !panel || !options.length) return;
  activeSearchOption = Math.max(-1, Math.min(index, options.length - 1));
  options.forEach((option, optionIndex) => {
    const active = optionIndex === activeSearchOption;
    option.classList.toggle('is-active', active);
    option.setAttribute('aria-selected', String(active));
  });
  if (activeSearchOption >= 0) {
    input.setAttribute('aria-activedescendant', options[activeSearchOption].id);
    options[activeSearchOption].scrollIntoView({ block: 'nearest' });
  } else input.removeAttribute('aria-activedescendant');
}
function updateSearchSuggestions(query) {
  const input = $('#q'), panel = $('#searchSuggestions');
  if (!input || !panel) return;
  const trimmed = query.trim();
  if (!trimmed) {
    panel.innerHTML = '';
    closeSearchSuggestions();
    return;
  }
  const matches = matchingMaterials(trimmed);
  if (!matches.length) {
    panel.innerHTML = '<p class="searchEmpty">Нічого не знайдено. Спробуйте ім’я, назву твору або напрям.</p>';
  } else {
    const items = matches.map(entry => {
      const item = entry.item;
      const topicSummary = item.topicId ? document.getElementById(item.topicId)?.querySelector('summary')?.textContent.trim() : '';
      const meta = topicSummary || [item.author, item.year].filter(Boolean).join(' · ');
      const category = searchCategory[item.category] || 'Матеріал';
      return '<a class="searchSuggestion" id="search-option-' + entry.index + '" role="option" aria-selected="false" href="' + articleUrl(item) + '"><span class="searchSuggestionType">' + searchEscape(category) + '</span><span class="searchSuggestionArrow" aria-hidden="true">↗</span><strong>' + searchEscape(item.title) + '</strong><span class="searchSuggestionMeta">' + searchEscape(meta) + '</span></a>';
    }).join('');
    panel.innerHTML = '<p class="searchSuggestionHeading">ЗНАЙДЕНО · ' + matches.length + '</p>' + items;
  }
  panel.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  activeSearchOption = -1;
}
$('#q').oninput = event => {
  show('#people', list('writer', event.target.value));
  updateSearchSuggestions(event.target.value);
};
$('#q').addEventListener('keydown', event => {
  const panel = $('#searchSuggestions');
  const options = panel ? [...panel.querySelectorAll('[role="option"]')] : [];
  if (event.key === 'Escape') {
    closeSearchSuggestions();
  } else if (event.key === 'ArrowDown' && options.length) {
    event.preventDefault();
    setActiveSearchOption(activeSearchOption + 1);
  } else if (event.key === 'ArrowUp' && options.length) {
    event.preventDefault();
    setActiveSearchOption(activeSearchOption < 0 ? options.length - 1 : activeSearchOption - 1);
  } else if (event.key === 'Enter' && options.length) {
    event.preventDefault();
    const chosen = options[activeSearchOption] || options[0];
    window.location.assign(chosen.href);
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.siteSearch')) closeSearchSuggestions();
});


$$('[data-f]').forEach(a=>a.onclick=()=>{$('#q').value=a.dataset.f;show('#people',list('writer',a.dataset.f))});
document.addEventListener('click', event => {
  const button = event.target.closest('[data-save]');
  const image = event.target.closest('figure img');
  const dialog = $('#zoom');
  if (button) {
    const title = button.dataset.save;
    const isSaved = !saved.includes(title);
    saved = isSaved ? [...saved, title] : saved.filter(item => item !== title);
    set('mmr_saved', saved);
    updateSaveButton(button, isSaved);
    updateFavoriteCount();
    toast(isSaved ? `«${title}» додано до обраного` : `«${title}» прибрано з обраного`);
  } else if (image) {
    dialog.classList.remove('favoritesDialog');
    dialog.innerHTML = `<img src="${image.src}" alt="${image.alt}"><p>${image.alt}. Натисніть, щоб закрити.</p>`;
    dialog.showModal();
  } else if (event.target.closest('[data-close-dialog]')) {
    dialog.close();
  } else if (event.target === dialog) {
    dialog.close();
  }
});
for (const [id, title, page] of [
  ['dorian', 'Оскар Вайлд', 'Oscar_Wilde'],
  ['keats', 'Джон Кітс', 'John_Keats'],
  ['mona', 'Мона Ліза, Леонардо да Вінчі', 'Mona_Lisa']
]) {
  const isDorian = id === 'dorian';
  const item = {
    title: isDorian ? 'Портрет Доріана Ґрея' : title,
    author: isDorian ? 'Оскар Вайлд · живопис Івана Олбрайта' : title,
    year: isDorian ? '1943–1944' : '',
    imageUrl: '',
    sourceUrl: isDorian ? 'https://www.gutenberg.org/ebooks/174' : id === 'keats' ? 'https://www.poetryfoundation.org/poems/44477/ode-on-a-grecian-urn' : 'https://www.louvre.fr/en/explore/the-palace/from-the-mona-lisa-to-the-wedding-feast-at-cana',
    topicId: id,
    ...(isDorian ? { imageUrl: '/images/dorian-gray.jpg' } : id === 'mona' ? MEDIA['Мона Ліза'] : MEDIA['Джон Кітс']),
    imageAlt: isDorian ? 'Картина Івана Олбрайта «Picture of Dorian Gray», 1943–1944' : id === 'keats' ? MEDIA['Джон Кітс'].imageAlt : 'Портрет Мони Лізи пензля Леонардо да Вінчі',
    imageSourceUrl: isDorian ? 'https://www.artic.edu/artworks/93798/picture-of-dorian-gray' : id === 'mona' ? MEDIA['Мона Ліза'].sourceUrl : MEDIA['Джон Кітс'].sourceUrl,
    description: isDorian ? 'Роман Оскара Вайлда про красу, моральний вибір і портрет, що стає дзеркалом учинків героя.' : id === 'keats' ? 'Ода Джона Кітса перетворює нерухомий античний образ на розмову про красу, час і мистецтво.' : 'Портрет Леонардо да Вінчі, чия мінлива усмішка стала одним із найвпізнаваніших образів світового мистецтва.',
    sources: isDorian ? [{ label: 'Project Gutenberg · текст роману', url: 'https://www.gutenberg.org/ebooks/174' }, { label: 'Art Institute of Chicago · картина Івана Олбрайта', url: 'https://www.artic.edu/artworks/93798/picture-of-dorian-gray' }] : id === 'keats' ? [{ label: 'Poetry Foundation · текст оди', url: 'https://www.poetryfoundation.org/poems/44477/ode-on-a-grecian-urn' }, { label: 'The Met · грецька амфора, об’єкт 98.8.13', url: 'https://www.metmuseum.org/art/collection/search/246725' }, { label: 'National Portrait Gallery · портрет Джона Кітса', url: 'https://www.npg.org.uk/collections/search/portrait/mw03558/John-Keats' }] : [{ label: 'Лувр · історія картини', url: 'https://www.louvre.fr/en/explore/the-palace/from-the-mona-lisa-to-the-wedding-feast-at-cana' }],
    category: 'topic'
  };
  item.sourceUrl = item.sources[0].url;
  const i = DATA.push(item) - 1;
  const d = document.getElementById(id);
  const credit = isDorian
    ? `Зображення: Іван Олбрайт, 1943–1944 · <a href="https://www.artic.edu/artworks/93798/picture-of-dorian-gray" target="_blank" rel="noopener noreferrer">Art Institute of Chicago</a>`
    : `<a href="${DATA[i].sourceUrl}" target="_blank" rel="noopener noreferrer">Джерело зображення</a>`;
  const summary = d.querySelector('summary');
  const artwork = document.createElement('div');
  artwork.className = 'topicArtwork';
  artwork.innerHTML = `<figure data-i="${i}">${NA}</figure><p class="imageCredit">${credit}</p>`;
  const copy = document.createElement('div');
  copy.className = 'topicCopy';
  while (summary.nextSibling) copy.append(summary.nextSibling);
  const actions = document.createElement('div');
  actions.className = 'topicActions';
  actions.innerHTML = `<a class="topicRead" href="${articleUrl(item)}">Читати матеріал <span aria-hidden="true">→</span></a>${saveButton(item.title)}`;
  copy.append(actions);
  summary.after(artwork, copy);
  load(artwork.querySelector('figure'));
}

