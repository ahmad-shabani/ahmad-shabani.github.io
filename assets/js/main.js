const root = document.documentElement;

// Light / dark theme. The choice is remembered between pages and visits.
document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (error) { /* storage blocked */ }
});

// Menu on small screens.
const menuButton = document.querySelector('[data-nav-toggle]');
menuButton.addEventListener('click', () => {
  const open = document.querySelector('.site-nav').classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});

// Turn "name [at] host [dot] se" into a working link. The page source keeps the protected form.
document.querySelectorAll('[data-email]').forEach((node) => {
  const address = node.textContent.trim().replace(' [at] ', '@').replace(' [dot] ', '.');
  const link = document.createElement('a');
  link.href = `mailto:${address}`;
  link.textContent = address;
  node.replaceWith(link);
});

document.querySelectorAll('[data-current-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

// Publication filters.
const filters = document.querySelectorAll('[data-filter]');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.setAttribute('aria-pressed', item === button));
    document.querySelectorAll('.pub').forEach((pub) => {
      pub.hidden = button.dataset.filter !== 'all' && pub.dataset.topic !== button.dataset.filter;
    });
  });
});
