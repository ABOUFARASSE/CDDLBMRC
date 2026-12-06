'use strict';

const encoder = new TextEncoder();
const known = new Set(['mission-1', 'mission-2', 'mission-3', 'mission-4', 'finale']);

for (const form of document.querySelectorAll('form[data-synthese]')) {
  const name = form.dataset.synthese;
  if (!known.has(name)) continue;
  const input = form.elements.namedItem('code');
  const submit = form.querySelector('button');
  const status = form.querySelector('[role="status"]');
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
      const response = await fetch(`${document.body.dataset.synthesesBase ?? ""}syntheses/${name}.enc?v=4`);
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
      const blob = new Blob([pdf], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Dossier-9-Synthese-${name}.pdf`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      input.value = '';
      status.textContent = 'Le téléchargement du PDF a été lancé.';
    } catch (error) {
      status.textContent = error instanceof TypeError ? 'Connexion indisponible. Réessaie dans un instant.' : error.message;
    } finally {
      submit.disabled = false;
    }
  });
}
