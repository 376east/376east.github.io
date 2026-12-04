(() => {
  const preference = '37.6east.theme';
  const page = document.documentElement;
  let dark = false;
  function restoreTheme() {
    try {
      dark = localStorage.getItem(preference) === 'dark';
    } catch {
      // Keep using the theme selected in this tab when storage is unavailable.
    }
  }

  restoreTheme();
  page.dataset.theme = dark ? 'dark' : 'red';

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function update() {
      page.dataset.theme = dark ? 'dark' : 'red';
      themeColor.content = dark ? '#101010' : '#c74834';
      const actionLabel = dark ? button.dataset.redLabel : button.dataset.darkLabel;
      button.setAttribute('aria-label', actionLabel);
      button.title = actionLabel;
    }

    button.addEventListener('click', () => {
      dark = !dark;
      update();
      try {
        localStorage.setItem(preference, page.dataset.theme);
      } catch {
        // Keep the user's choice until this page is closed or reloaded.
      }
    });
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      restoreTheme();
      update();
    });
    update();
    button.hidden = false;
  });
})();
