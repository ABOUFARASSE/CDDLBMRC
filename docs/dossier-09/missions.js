'use strict';

const answers = [...document.querySelectorAll('textarea[data-answer]')];
const status = document.getElementById('save-status');
const pagePath = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '');

function storageKey(field) {
  return `cddlbmrc:v1:${pagePath}:${field.id}`;
}

const groups = new Map();

for (const field of answers) {
  const group = field.dataset.correction || field.id;
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push(field);

  try {
    let saved = localStorage.getItem(storageKey(field));
    if (saved === null && field.id === 'sony') {
      saved = localStorage.getItem(`cddlbmrc:v1:${pagePath.replace(/application$/, 'mission-4')}:sony`);
    }
    field.value = saved ?? '';
  } catch {
    status.textContent = 'Le stockage est indisponible. Recopie tes réponses avant de quitter la page.';
  }
}

for (const [group, fields] of groups) {
  const correction = document.getElementById(group + '-correction');
  const button = document.querySelector(`[aria-controls="${correction.id}"]`);
  const updateAvailability = () => {
    button.disabled = correction.hidden && !fields.some(field => field.value.trim());
  };

  button.hidden = false;
  updateAvailability();
  for (const field of fields) {
    field.addEventListener('input', () => {
      updateAvailability();
      try {
        localStorage.setItem(storageKey(field), field.value);
        status.textContent = 'Réponses enregistrées sur cet appareil.';
      } catch {
        status.textContent = 'Le stockage est indisponible. Recopie tes réponses avant de quitter la page.';
      }
    });
  }

  button.addEventListener('click', () => {
    correction.hidden = !correction.hidden;
    button.setAttribute('aria-expanded', String(!correction.hidden));
    button.textContent = correction.hidden ? 'Afficher le corrigé' : 'Masquer le corrigé';
    updateAvailability();
  });
}

for (const box of document.querySelectorAll('.player[data-video]')) {
  const button = box.querySelector('.load-video');
  const id = box.dataset.video;
  if (!/^[\w-]{11}$/.test(id)) continue;
  button.hidden = false;
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    player.title = box.closest('.video').querySelector('h2').textContent;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(player);
    player.focus();
  });
}
