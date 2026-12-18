const menu = document.querySelector('.menu');
const navigation = document.querySelector('#nav-links');

function setMenu(opened) {
  navigation.classList.toggle('open', opened);
  menu.setAttribute('aria-expanded', String(opened));
  menu.setAttribute('aria-label', opened ? 'إغلاق القائمة' : 'فتح القائمة');
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const stage = document.querySelector('#stage');
document.querySelectorAll('.stage-link').forEach(link => {
  link.addEventListener('click', () => { stage.value = link.dataset.stage; });
});

document.querySelector('#inquiry').addEventListener('submit', event => {
  event.preventDefault();
  const question = document.querySelector('#message').value.trim();
  const message = `مرحبًا مستر ملاك، أود الاستفسار عن حصص اللغة الإنجليزية لـ${stage.value}.${question ? `\n${question}` : ''}`;
  window.open(`https://wa.me/201211701927?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

const scene = document.querySelector('#portrait-scene');
const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');
if (scene && motionAllowed.matches) {
  scene.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const bounds = scene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    scene.style.setProperty('--rx', `${-y * 10}deg`);
    scene.style.setProperty('--ry', `${x * 12}deg`);
    scene.style.setProperty('--lift', '-3px');
  });
  scene.addEventListener('pointerleave', () => {
    scene.style.setProperty('--rx', '0deg');
    scene.style.setProperty('--ry', '0deg');
    scene.style.setProperty('--lift', '0px');
  });
  if ('IntersectionObserver' in window) {
    const items = document.querySelectorAll('.about-grid, .section-heading, .stage, .lesson, .contact-grid');
    document.documentElement.classList.add('reveal-ready');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });
    for (const item of items) {
      item.classList.add('reveal');
      observer.observe(item);
    }
  }
}
