// The same menu works on translated pages and both standalone service pages.
(() => {
  const toggle = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  if (!toggle || !menu) return;
  function setOpen(open) {
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  new ResizeObserver(() => { if (!toggle.offsetWidth) setOpen(false); }).observe(toggle);
  window.addEventListener('pageshow', () => setOpen(false));
})();

function siteLanguage(title, description) {
  let current = 'en';
  try { if (localStorage.getItem('social-effect-language') === 'hy') current = 'hy'; } catch {}
  const meta = document.querySelector('meta[name=description]');
  const english = [document.title, meta.content];
  const buttons = document.querySelectorAll('.lang button');
  function update(language) {
    document.documentElement.lang = language;
    document.body.classList.toggle('lang-hy', language === 'hy');
    [document.title, meta.content] = language === 'hy' ? [title + ' — Social Effect', description] : english;
    buttons.forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-placeholder]').forEach(field => {
      field.dataset.original ||= field.placeholder;
      field.placeholder = language === 'hy' ? field.dataset.placeholder : field.dataset.original;
    });
    requestAnimationFrame(() => document.querySelectorAll('.faq-item.open .faq-a').forEach(a => a.style.maxHeight = a.scrollHeight + 'px'));
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    update(button.dataset.lang);
    try { localStorage.setItem('social-effect-language', button.dataset.lang); } catch {}
  }));
  update(current);
  return current;
}

const brief = document.querySelector('#brief-form');
if (brief) {
  const preview = document.querySelector('#preview');
  const draft = document.querySelector('#draft');
  const open = document.querySelector('#open-email');
  brief.addEventListener('input', () => preview.hidden = true);
  document.querySelectorAll('.lang button').forEach(button => button.addEventListener('click', () => preview.hidden = true));
  brief.addEventListener('submit', event => {
    event.preventDefault();
    const fields = [...brief.querySelectorAll('input[required], textarea[required]')];
    const blank = fields.find(field => !field.value.trim());
    if (blank) { blank.value = ''; blank.reportValidity(); return; }
    const hy = document.documentElement.lang === 'hy';
    const subject = hy ? 'Նոր նախագիծ' : 'Project enquiry';
    draft.value = fields.map(field => field.labels[0].textContent + '\n' + field.value.trim()).join('\n\n');
    open.href = 'mailto:social.effect.team@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(draft.value);
    preview.hidden = false;
    draft.focus();
    draft.select();
  });
}
