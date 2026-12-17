(() => {
  const select = document.querySelector('#language');
  const groups = [...document.querySelectorAll('[data-language]')];
  const languageTags = { zh: 'zh-tw', en: 'en-us', ja: 'ja-jp', ko: 'ko-kr' };
  const available = [...select.options].map(option => option.value);
  const matchLanguage = (tag) => {
    const parts = (tag || '').toLowerCase().split('-');
    if (parts[0] === 'zh' &&
        (parts.includes('hans') || (!parts.includes('hant') && /^(cn|sg|my)$/.test(parts[1])))) return;
    const value = languageTags[parts[0]];
    return available.includes(value) ? value : undefined;
  };
  const chooseLanguage = () => {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested !== null) return matchLanguage(requested) || 'en-us';
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
    return preferences.map(matchLanguage).find(Boolean) || 'en-us';
  };
  const update = (value) => {
    const active = groups.find(group => group.dataset.language === value);
    for (const group of groups) group.hidden = group.dataset.language !== value;
    select.value = value;
    document.documentElement.lang = active.lang;
    document.title = active.dataset.title;
  };
  update(chooseLanguage());
  select.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('lang', select.value);
    history.replaceState(null, '', url);
    update(select.value);
  });
})();
