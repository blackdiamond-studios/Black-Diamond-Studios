
const menuToggle = document.querySelector('.menu-toggle');
const sideMenu = document.querySelector('.side-menu');
const backdrop = document.querySelector('.menu-backdrop');
const header = document.querySelector('.site-header');

function setMenu(open) {
  if (!menuToggle || !sideMenu || !backdrop) return;

  menuToggle.setAttribute('aria-expanded', String(open));
  sideMenu.setAttribute('aria-hidden', String(!open));

  sideMenu.classList.toggle('open', open);
  backdrop.classList.toggle('visible', open);

  document.body.classList.toggle('menu-open', open);
}

menuToggle?.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

backdrop?.addEventListener('click', () => setMenu(false));

sideMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});

// HEADER FADE ON SCROLL

let previousScroll = 0;

window.addEventListener('scroll', () => {
  if (!header ||
      menuToggle?.getAttribute('aria-expanded') === 'true') {
    return;
  }

  const currentScroll = window.scrollY;

  header.classList.toggle(
    'header-hidden',
    currentScroll > 140 && currentScroll > previousScroll
  );

  if (currentScroll < 50) {
    header.classList.remove('header-hidden');
  }

  previousScroll = currentScroll;

}, { passive: true });

// AUTOMATIC COPYRIGHT YEAR

document.querySelectorAll('#year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// CONTACT FORM

const form = document.querySelector('#contact-form');

form?.addEventListener('submit', event => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const data = new FormData(form);

  const subject = encodeURIComponent(
    'Website enquiry — Black Diamond Studios'
  );

  const body = encodeURIComponent(
    `First name: ${data.get('firstName')}\n` +
    `Last name: ${data.get('lastName')}\n` +
    `Email address: ${data.get('email')}\n` +
    `Phone number: ${data.get('phone') || 'Not provided'}\n\n` +
    `Reasoning:\n${data.get('reasoning')}`
  );

  const status = document.querySelector('#form-status');

  status.textContent =
    'Your email draft is being opened. Review it and press Send in your email app.';

  window.location.href =
    `mailto:blackdiamondstudios0@gmail.com?subject=${subject}&body=${body}`;
});
