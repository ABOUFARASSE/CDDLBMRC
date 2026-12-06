'use strict';

const encoder = new TextEncoder();
const known = new Set(['mission-1', 'mission-2', 'mission-3', 'mission-4', 'finale']);

for (const form of document.querySelectorAll('form[data-synthese]')) {
  const name = form.dataset.synthese;
  if (!known.has(name)) continue;
  const input = form.elements.namedItem('code');
  const submit = form.querySelector('button');
  const status = form.querySelector('[role="status"]');
  const result = form.querySelector('.synthese-result');
  const preview = result.querySelector('img');
  const open = result.querySelector('.open-pdf');
  const download = result.querySelector('.download-pdf');
  let pdfUrl;
  let previewUrl;
  if (!globalThis.crypto?.subtle) {
    status.textContent = 'Ouvre cette page en HTTPS avec un navigateur récent pour télécharger la synthèse.';
    continue;
  }
  submit.disabled = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const code = input.value.trim().toUpperCase();
    if (!/^[A-HJ-NP-Z2-9]{4}$/.test(code)) {
      status.textContent = 'Saisis les quatre caractères du code remis en classe.';
      input.focus();
      return;
    }
    submit.disabled = true;
    status.textContent = 'Vérification du code…';
    try {
      const base = `${document.body.dataset.synthesesBase ?? ''}syntheses/`;
      const response = await fetch(`${base}${name}.enc?v=4`);
      if (!response.ok) throw new Error('Téléchargement indisponible. Réessaie dans un instant.');
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.length < 45) throw new Error('Fichier indisponible. Réessaie dans un instant.');
      const material = await crypto.subtle.importKey('raw', encoder.encode(code), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: bytes.slice(0, 16), iterations: 310000, hash: 'SHA-256' },
        material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
      );
      let pdf;
      try {
        pdf = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: bytes.slice(16, 28), additionalData: encoder.encode(name) },
          key, bytes.slice(28)
        );
      } catch {
        throw new Error('Code incorrect pour cette synthèse. Vérifie le code remis en classe.');
      }
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      pdfUrl = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
      open.href = pdfUrl;
      download.href = pdfUrl;
      download.download = `Dossier-9-Synthese-${name}.pdf`;
      result.hidden = false;
      preview.hidden = true;
      preview.removeAttribute('src');
      input.value = '';
      status.textContent = 'Code accepté. Tu peux ouvrir ou télécharger le PDF.';

      try {
        const imageResponse = await fetch(`${base}${name}-apercu.enc`);
        if (!imageResponse.ok) throw new Error('Aperçu indisponible');
        const imageBytes = new Uint8Array(await imageResponse.arrayBuffer());
        const image = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: imageBytes.slice(0, 12), additionalData: encoder.encode(name + '-apercu') },
          key, imageBytes.slice(12)
        );
        previewUrl = URL.createObjectURL(new Blob([image], { type: 'image/jpeg' }));
        preview.src = previewUrl;
        preview.hidden = false;
        status.textContent = 'Code accepté. La synthèse s’affiche ci-dessous.';
      } catch {
        status.textContent = 'Aperçu indisponible. Utilise le bouton pour ouvrir ou télécharger le PDF.';
      }
    } catch (error) {
      status.textContent = error instanceof TypeError ? 'Connexion indisponible. Réessaie dans un instant.' : error.message;
    } finally {
      submit.disabled = false;
    }
  });
}
