(function(){
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const theme = stored || (systemPrefersLight ? 'light' : 'dark');
  if(theme==='light'){ root.classList.add('theme-light'); }
  document.getElementById('year').textContent = new Date().getFullYear();
  const btn = document.getElementById('themeToggle');
  btn?.addEventListener('click', () => {
    const isLight = root.classList.toggle('theme-light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
})();
