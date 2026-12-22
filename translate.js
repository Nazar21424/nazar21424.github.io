// Переклад сторінки українською / англійською через віджет Google (потрібен інтернет)
const isEnglish = document.cookie.includes('googtrans=/uk/en');
const langButton = $('#lang');
langButton.textContent = isEnglish ? 'Українською' : 'English';
langButton.onclick = () => {
  const old = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  if (isEnglish) {
    document.cookie = old;
    document.cookie = `${old}; domain=.${location.hostname}`;
  } else {
    document.cookie = 'googtrans=/uk/en; path=/';
  }
  location.reload();
};
if (isEnglish) {
  window.startTranslate = () => new google.translate.TranslateElement({ pageLanguage: 'uk', includedLanguages: 'uk,en', autoDisplay: false }, 'gt');
  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=startTranslate';
  document.body.append(script);
}
