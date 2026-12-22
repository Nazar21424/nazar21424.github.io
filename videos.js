// Відео та додаткові каталоги для поглибленого читання.
const VIDEOS = [
  ['#video-books', 'Johannes Gutenberg: Die Gutenberg-Presse, Uni Mainz (нім.)', 'MLZIPCNSZX8'],
  ['#video-books', 'Перші друковані книги в Україні', 'vvXzpcq3Uow'],
  ['#video-books', 'Early Printed Books in Ukraine, Part 1', 'njPYUqc6eCU'],
  ['#video-books', 'Reading Pictures: A History of Illustration', 'tcf3e9h6ywk'],
  ['#dorian', 'The Picture of Dorian Gray: Summary and Analysis', 'tOBSfJ5QzHU'],
  ['#keats', 'Ode on a Grecian Urn', 'GoOf6_yVAvc'],
  ['#eras', 'What makes something “Kafkaesque”? TED-Ed', 'wkPR4Rcf4ww']
];

VIDEOS.forEach(([place, title, id]) => {
  const target = document.querySelector(place);
  if (!target) return;
  const block = `<figure class="videoEmbed"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><figcaption><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">${title}</a></figcaption></figure>`;
  target.insertAdjacentHTML('beforeend', block);
});

const LINKS = [
  ['Артур Рекхем: ілюстрації', COMMONS + 'Category:Arthur_Rackham%27s_Illustrations_of_Peter_Pan_in_Kensington_Gardens_(1906)'],
  ['Гюстав Доре: ілюстрації', COMMONS + 'Category:Illustrations_by_Gustave_Dor%C3%A9'],
  ['Кость Лавро: роботи', COMMONS + 'Category:Kost_Lavro'],
  ['Владислав Єрко: видавництво', 'https://ababahalamaha.com.ua/'],
  ['Георгій Якутович: пошук у НБУВ', 'https://www.nbuv.gov.ua/'],
  ['Доріан Ґрей: Morgan Library', 'https://www.themorgan.org/collection/oscar-wilde/the-picture-of-dorian-gray'],
  ['Грецькі вази: Британський музей (не конкретна ваза з оди)', 'https://www.britishmuseum.org/collection/galleries/greek-vases']
];

const artistSources = document.querySelector('#source-artists');
if (artistSources) {
  artistSources.innerHTML = LINKS.map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer"><strong>${name}</strong><span>Каталог і додаткові матеріали</span></a></li>`).join('');
}
