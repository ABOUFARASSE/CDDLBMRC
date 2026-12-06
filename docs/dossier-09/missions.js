'use strict';

const answers = [...document.querySelectorAll('textarea[data-answer]')];
const status = document.getElementById('save-status');
const pagePath = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '');

function storageKey(field) {
  return `cddlbmrc:v1:${pagePath}:${field.id}`;
}

for (const field of answers) {
  try {
    field.value = localStorage.getItem(storageKey(field)) ?? '';
  } catch {
    status.textContent = 'Le stockage est indisponible. Recopie tes réponses avant de quitter la page.';
  }

  const correction = document.getElementById(field.id + '-correction');
  const button = document.querySelector(`[aria-controls="${correction.id}"]`);
  button.hidden = false;
  button.disabled = !field.value.trim();

  field.addEventListener('input', () => {
    button.disabled = !field.value.trim() && correction.hidden;
    try {
      localStorage.setItem(storageKey(field), field.value);
      status.textContent = 'Réponses enregistrées sur cet appareil.';
    } catch {
      status.textContent = 'Le stockage est indisponible. Recopie tes réponses avant de quitter la page.';
    }
  });

  button.addEventListener('click', () => {
    correction.hidden = !correction.hidden;
    button.setAttribute('aria-expanded', String(!correction.hidden));
    button.textContent = correction.hidden ? 'Afficher le corrigé' : 'Masquer le corrigé';
    button.disabled = correction.hidden && !field.value.trim();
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
