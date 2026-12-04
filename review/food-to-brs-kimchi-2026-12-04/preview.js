const theme = window.matchMedia('(prefers-color-scheme: dark)');
function setTheme() {
  document.documentElement.dataset.theme = theme.matches ? 'dark' : 'light';
}
setTheme();
theme.addEventListener('change', setTheme);

function setDisclosure(trigger, open) {
  trigger.setAttribute('aria-expanded', String(open));
  document.getElementById(trigger.getAttribute('aria-controls')).hidden = !open;
}
for (const trigger of document.querySelectorAll('.brs-dietary-lever-trigger')) {
  trigger.addEventListener('click', () => setDisclosure(trigger, trigger.getAttribute('aria-expanded') === 'false'));
}
function openDeepLink() {
  const target = document.getElementById(location.hash.slice(1));
  const trigger = target?.closest('.proposition')?.querySelector('.brs-dietary-lever-trigger');
  if (trigger) {
    setDisclosure(trigger, true);
    target.scrollIntoView();
  }
}
window.addEventListener('hashchange', openDeepLink);
openDeepLink();
