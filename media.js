// Перевірені посилання на зображення та відео. Одна картка = один запис.
const COMMONS = 'https://commons.wikimedia.org/wiki/';
// Зі сторінки File: на Commons отримуємо сам файл
const file = name => {
  let fileName;
  try { fileName = decodeURIComponent(name); } catch { fileName = name; }
  const encoded = encodeURIComponent(fileName).replace(/%20/g, '_');
  return { imageUrl: `${COMMONS}Special:FilePath/${encoded}?width=900`, sourceUrl: `${COMMONS}File:${encoded}` };
};
const MEDIA = {
  'Мона Ліза': file('Leonardo_da_Vinci_-_Mona_Lisa_(Louvre,_Paris).jpg'),
  'Зоряна ніч': { sourceUrl: 'https://www.moma.org/collection/works/79802' },
  'Дівчина з перловою сережкою': { sourceUrl: 'https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring' },
  'Народження Венери': { sourceUrl: 'https://www.uffizi.it/en/artworks/birth-of-venus' },
  'Офелія': { ...file('John_Everett_Millais_-_Ophelia_-_Google_Art_Project.jpg'), imageAlt: 'Офелія, Джон Еверетт Мілле, 1851–1852. Tate Britain.' },
  'Леся Українка': { ...file('Портрет Лесі Українки (Іван Труш).jpg'), imageAlt: 'Портрет Лесі Українки роботи Івана Труша, 1900. Колекція Львівського національного музею.' },
  'Лісова пісня · обкладинка видання 1914': { ...file('Лісова пісня. Обкладинка видання 1914 р.jpg'), imageAlt: 'Обкладинка видання «Лісової пісні» Лесі Українки, 1914.' },
  'Пересопницьке Євангеліє · мініатюра Матвія': { ...file('Peresopnytske Gospel 04.jpg'), imageAlt: 'Мініатюра євангеліста Матвія з Пересопницького Євангелія, 1556–1561. Федуско із Самбора.' },
  'Джон Кітс': { ...file('John_Keats,_portrait_by_Joseph_Severn.jpg'), sourceUrl: 'https://www.npg.org.uk/collections/search/portrait/mw03558/John-Keats', imageAlt: 'Портрет Джона Кітса, написаний Джозефом Северном близько 1821–1823 років. National Portrait Gallery, London.' },
  'Леді з Шалот': file('John_William_Waterhouse_The_Lady_of_Shalott.jpg'),
  'Свобода, що веде народ': { sourceUrl: 'https://collections.louvre.fr/en/ark:/53355/cl010065872' },
  'Мандрівник над морем туману': file('Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg'),
  'Крик': file('Edvard_Munch_-_The_Scream_-_NG.M.00939_-_National_Museum_of_Art,_Architecture_and_Design.jpg'),
  'Alice’s Adventures in Wonderland': file('Alice_par_John_Tenniel_30.png'),
  'Winnie-the-Pooh': file('Winnie-the-Pooh_170.png'),
  'The Great Gatsby': file('The_Great_Gatsby_cover_1925_wikisource.jpg'),
  'A Christmas Carol': file('Christmascarol1843_--_Cover.jpg'),
  'The Wonderful Wizard of Oz': file('The_Wonderful_Wizard_of_Oz_first_edition_cover.jpg')
};
// Для музейних сторінок зображення береться зі статті Вікіпедії про цей самий твір
const WIKI = { 'Зоряна ніч': 'The_Starry_Night', 'Дівчина з перловою сережкою': 'Girl_with_a_Pearl_Earring', 'Народження Венери': 'The_Birth_of_Venus', 'Свобода, що веде народ': 'Liberty_Leading_the_People' };

const EXTRA_BOOKS = [
  { title: 'Alice: обкладинка 1865', author: 'Льюїс Керрол', year: '1865', description: 'Обкладинка видання.', category: 'book', ...file('Alice%27s_Adventures_in_Wonderland_cover_(1865).jpg') },
  { title: '«Русалка і Куць» (марка 2020)', author: 'Софія Караффа-Корбут', year: '2020', description: 'Поштова марка з ілюстрацією до «Лісової пісні» Лесі Українки.', category: 'book', ...file('Stamp_of_Ukraine_s1818.jpg') },
  { title: 'Лісова пісня · обкладинка видання 1914', author: 'Леся Українка', year: '1914', description: 'Обкладинка раннього окремого видання драми-феєрії «Лісова пісня».', category: 'book' },
  { title: 'Пересопницьке Євангеліє · мініатюра Матвія', author: 'Федуско із Самбора', year: '1556–1561', description: 'Сторінка українського рукопису з мініатюрою євангеліста Матвія.', category: 'book' }
];



// Першоджерела для карток і сторінок матеріалів.
const MATERIAL_SOURCES = {
  'Тарас Шевченко': [{ label: 'Національна бібліотека України імені В. І. Вернадського', url: 'https://www.nbuv.gov.ua/node/1879' }, { label: 'Енциклопедія сучасної України', url: 'https://esu.com.ua/' }],
  'Іван Франко': [{ label: 'Національна бібліотека України імені В. І. Вернадського', url: 'https://www.nbuv.gov.ua/node/4250' }, { label: 'Енциклопедія сучасної України', url: 'https://esu.com.ua/' }],
  'Леся Українка': [{ label: 'Національна бібліотека України імені В. І. Вернадського', url: 'https://nbuv.gov.ua/node/5486' }, { label: 'Музей Лесі Українки', url: 'https://www.lukrainka.name/' }],
  'Ольга Кобилянська': [{ label: 'Енциклопедія сучасної України', url: 'https://esu.com.ua/article-8859' }, { label: 'Чернівецький літературно-меморіальний музей Ольги Кобилянської', url: 'https://kobylanska-museum.cv.ua/' }],
  'Михайло Коцюбинський': [{ label: 'Енциклопедія сучасної України', url: 'https://esu.com.ua/article-1182' }, { label: 'Музей Михайла Коцюбинського', url: 'https://kotsubinsky.org/' }],
  'Іван Нечуй-Левицький': [{ label: 'Енциклопедія сучасної України', url: 'https://esu.com.ua/article-72009' }, { label: 'Національна бібліотека України імені В. І. Вернадського', url: 'https://www.nbuv.gov.ua/' }],
  'Василь Стефаник': [{ label: 'Національна бібліотека України імені В. І. Вернадського', url: 'https://nbuv.gov.ua/node/5544' }, { label: 'Музей Василя Стефаника', url: 'https://stefanyk-museum.if.ua/' }],
  'Ліна Костенко': [{ label: 'Енциклопедія сучасної України', url: 'https://esu.com.ua/article-3960' }, { label: 'Національна бібліотека України імені В. І. Вернадського', url: 'https://www.nbuv.gov.ua/' }],
  'Вільям Шекспір': [{ label: 'Folger Shakespeare Library', url: 'https://www.folger.edu/explore/shakespeares-life/' }],
  'Джейн Остін': [{ label: 'Jane Austen’s House', url: 'https://janeaustens.house/jane-austen/jane-austen-a-life/' }],
  'Чарльз Дікенс': [{ label: 'Charles Dickens Museum', url: 'https://dickensmuseum.com/pages/about-us' }],
  'Віктор Гюго': [{ label: 'Maison de Victor Hugo', url: 'https://www.maisonsvictorhugo.paris.fr/en/paris/museum/history-museum' }],
  'Йоганн Вольфганг Ґете': [{ label: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/biography/Johann-Wolfgang-von-Goethe' }],
  'Франц Кафка': [{ label: 'Franz Kafka Museum', url: 'https://kafkamuseum.cz/en/timeline' }],
  'Вірджинія Вулф': [{ label: 'The British Library', url: 'https://www.britishlibrary.cn/en/authors/virginia-woolf/' }],
  'Мона Ліза': [{ label: 'Лувр · історія картини', url: 'https://www.louvre.fr/en/explore/the-palace/from-the-mona-lisa-to-the-wedding-feast-at-cana' }],
  'Зоряна ніч': [{ label: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/79802' }],
  'Дівчина з перловою сережкою': [{ label: 'Mauritshuis · колекція', url: 'https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring' }],
  'Народження Венери': [{ label: 'Галерея Уффіці', url: 'https://www.uffizi.it/en/artworks/birth-of-venus' }],
  'Офелія': [{ label: 'Tate · Ophelia', url: 'https://www.tate.org.uk/art/artworks/millais-ophelia-n01506' }],
  'Леді з Шалот': [{ label: 'Tate · The Lady of Shalott', url: 'https://www.tate.org.uk/art/artworks/waterhouse-the-lady-of-shalott-n01543' }],
  'Свобода, що веде народ': [{ label: 'Лувр · колекція', url: 'https://collections.louvre.fr/en/ark:/53355/cl010065872' }],
  'Мандрівник над морем туману': [{ label: 'Hamburger Kunsthalle · колекція', url: 'https://shk-museum.de/kunstwerk/wanderer-ueber-dem-nebelmeer/' }],
  'Крик': [{ label: 'Музей Мунка', url: 'https://www.munch.no/en/object/PE.M.00326' }],
  'Alice’s Adventures in Wonderland': [{ label: 'Project Gutenberg · повний текст', url: 'https://www.gutenberg.org/ebooks/11' }],
  'Through the Looking-Glass': [{ label: 'Project Gutenberg · повний текст', url: 'https://www.gutenberg.org/ebooks/12' }],
  'Winnie-the-Pooh': [{ label: 'Project Gutenberg · повний текст', url: 'https://www.gutenberg.org/ebooks/67098' }],
  'The Wind in the Willows': [{ label: 'Project Gutenberg · повний текст', url: 'https://www.gutenberg.org/ebooks/289' }],
  'A Christmas Carol': [{ label: 'Project Gutenberg · повний текст', url: 'https://www.gutenberg.org/ebooks/46' }],
  'The Great Gatsby': [{ label: 'Cambridge University Press · видання роману', url: 'https://assets.cambridge.org/97805217/66203/frontmatter/9780521766203_frontmatter.pdf' }],
  'The Wonderful Wizard of Oz': [{ label: 'Project Gutenberg · повний текст', url: 'https://www.gutenberg.org/ebooks/55' }],
  'Peter Pan in Kensington Gardens': [{ label: 'Project Gutenberg · повний текст', url: 'https://www.gutenberg.org/ebooks/26999' }],
  'Alice: обкладинка 1865': [{ label: 'Project Gutenberg · видання твору', url: 'https://www.gutenberg.org/ebooks/11' }],
  '«Русалка і Куць» (марка 2020)': [{ label: 'Укрпошта · каталог філателістичної продукції', url: 'https://www.ukrposhta.ua/content/doc/philately-of-ukraine/filateliya_ukrayiny-21.pdf' }],
  'Лісова пісня · обкладинка видання 1914': [{ label: 'Wikimedia Commons · обкладинка видання 1914 року', url: 'https://commons.wikimedia.org/wiki/File:%D0%9B%D1%96%D1%81%D0%BE%D0%B2%D0%B0_%D0%BF%D1%96%D1%81%D0%BD%D1%8F._%D0%9E%D0%B1%D0%BA%D0%BB%D0%B0%D0%B4%D0%B8%D0%BD%D0%BA%D0%B0_%D0%B2%D0%B8%D0%B4%D0%B0%D0%BD%D0%BD%D1%8F_1914_%D1%80.jpg' }],
  'Пересопницьке Євангеліє · мініатюра Матвія': [{ label: 'Wikimedia Commons · мініатюра з Пересопницького Євангелія', url: 'https://commons.wikimedia.org/wiki/File:Peresopnytske_Gospel_04.jpg' }, { label: 'Державна архівна служба України', url: 'https://archives.gov.ua/' }]
};
