const toggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById(toggle.getAttribute('aria-controls'));

function setExpanded(expanded) {
  toggle.setAttribute('aria-expanded', String(expanded));
}

toggle.hidden = false;
toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setExpanded(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setExpanded(false);
    toggle.focus();
  }
});
matchMedia('(max-width: 60rem)').addEventListener('change', () => setExpanded(false));
