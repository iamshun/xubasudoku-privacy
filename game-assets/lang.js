(() => {
  const select = document.querySelector('#language');
  const groups = [...document.querySelectorAll('[data-language]')];
  const update = (value) => {
    if (![...select.options].some(option => option.value === value)) value = 'zh-tw';
    const active = groups.find(group => group.dataset.language === value);
    for (const group of groups) group.hidden = group.dataset.language !== value;
    select.value = value;
    document.documentElement.lang = active.lang;
    document.title = active.dataset.title;
  };
  update(new URL(location.href).searchParams.get('lang')?.toLowerCase());
  select.addEventListener('change', () => {
    const url = new URL(location.href);
    if (select.value === 'zh-tw') url.searchParams.delete('lang');
    else url.searchParams.set('lang', select.value);
    history.replaceState(null, '', url);
    update(select.value);
  });
})();
