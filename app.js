(() => {
  'use strict';
  const languageButton = document.querySelector('#language');
  const copyButton = document.querySelector('#copy-email');
  const papers = [...document.querySelectorAll('.paper')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  let language = 'zh';
  let activeFilter = 'all';
  const themeButton = document.querySelector('#theme-toggle');
  let theme = 'light';
  try { if (localStorage.getItem('junlan-theme') === 'dark') theme = 'dark'; } catch (_) {}
  function updateThemeLabel() {
    themeButton.setAttribute('aria-label', language === 'zh' ? (theme === 'dark' ? '切换浅色模式' : '切换深色模式') : (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'));
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  function setTheme(next) {
    theme = next;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#161918' : '#fbfaf6';
    updateThemeLabel();
    try { localStorage.setItem('junlan-theme', theme); } catch (_) {}
  }
  themeButton.addEventListener('click', () => setTheme(theme === 'dark' ? 'light' : 'dark'));
  setTheme(theme);
  try { const stored = localStorage.getItem('junlan-language'); if (stored === 'en') language = stored; } catch (_) {}

  function updateResult() {
    const count = papers.filter(paper => !paper.hidden).length;
    document.querySelector('#filter-result').textContent = language === 'zh' ? `显示 ${count} 项研究` : `Showing ${count} research ${count === 1 ? 'project' : 'projects'}`;
  }
  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-zh][data-en]').forEach(element => {
      element.textContent = element.dataset[language].replace(/\\n/g, '\n');
    });
    languageButton.textContent = language === 'zh' ? 'EN' : '中文';
    languageButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换为中文');
    document.querySelector('#copy-status').textContent = '';
    try { localStorage.setItem('junlan-language', language); } catch (_) {}
    updateThemeLabel();
    updateResult();
  }
  function setFilter(filter) {
    activeFilter = filter;
    filters.forEach(button => {
      const selected = button.dataset.filter === activeFilter;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    papers.forEach(paper => { paper.hidden = activeFilter !== 'all' && !paper.dataset.topics.split(' ').includes(activeFilter); });
    updateResult();
  }
  languageButton.addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));
  filters.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  document.querySelectorAll('[data-filter-link]').forEach(link => link.addEventListener('click', () => setFilter(link.dataset.filterLink)));
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('2769612193@qq.com');
      status.textContent = language === 'zh' ? '邮箱已复制。' : 'Email copied.';
    } catch (_) {
      status.textContent = language === 'zh' ? '请复制上方邮箱，或点击邮箱发送邮件。' : 'Select the email above to copy it, or click it to send a message.';
    }
  });
  setLanguage(language);
})();
