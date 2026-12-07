'use strict';

(() => {
  const identityKey = 'cddlbmrc:d9:identite';
  const draftsKey = 'cddlbmrc:d9:reponses';
  const storage = window.sessionStorage;
  const page = document.body.dataset.collecte;
  const fields = [...document.querySelectorAll('textarea[data-answer]')];
  const panel = document.querySelector('#identification-eleve');
  const status = document.querySelector('#save-status');
  const missionButton = document.querySelector('#envoyer-reponses');
  const publicKeyUrl = new URL('cle-publique.json', document.currentScript.src);
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload') storage.removeItem(identityKey);

  function read(key) {
    try { return JSON.parse(storage.getItem(key)); } catch { return null; }
  }

  let student = null;
  let drafts = {};
  const b64 = buffer => btoa(Array.from(new Uint8Array(buffer), byte => String.fromCharCode(byte)).join(''));

  async function download(button) {
    button.disabled = true;
    const message = panel.querySelector('[role=status]');
    try {
      if (!Object.values(drafts).some(section => Object.values(section).some(answer => answer.value.trim()))) {
        message.textContent = 'Saisis au moins une réponse avant de télécharger ton fichier.';
        return;
      }
      const response = await fetch(publicKeyUrl);
      if (!response.ok) throw new Error();
      const publicKey = await crypto.subtle.importKey('jwk', await response.json(),
        {name:'RSA-OAEP', hash:'SHA-256'}, false, ['wrapKey']);
      const key = await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt']);
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = new TextEncoder().encode(JSON.stringify({student,drafts,exportedAt:new Date().toISOString()}));
      const [sealed, wrapped] = await Promise.all([
        crypto.subtle.encrypt({name:'AES-GCM',iv},key,data),
        crypto.subtle.wrapKey('raw',key,publicKey,{name:'RSA-OAEP'})
      ]);
      const file = new Blob([JSON.stringify({version:1,iv:b64(iv),key:b64(wrapped),data:b64(sealed)})],{type:'application/json'});
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Dossier9-' + student.id + '.cddlbmrc';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      message.textContent = 'Fichier téléchargé. Remets-le à ton enseignant via l’ENT.';
    } catch {
      message.textContent = 'Téléchargement impossible. Tes réponses restent dans cet onglet.';
    } finally {
      button.disabled = false;
    }
  }

  function render() {
    student = read(identityKey);
    drafts = student ? read(draftsKey) ?? {} : {};
    if (student) {
      panel.innerHTML = '<p class="identite-active"></p><button class="reveal" type="button" data-export>Télécharger mes réponses</button> <button class="reveal" type="button" data-close>Terminer ma session</button><p role="status"></p>';
      panel.querySelector('.identite-active').textContent = 'Session de ' + student.prenom + ' ' + student.nom + ' · Groupe ' + student.groupe;
      panel.querySelector('[data-export]').onclick = event => download(event.currentTarget);
      panel.querySelector('[data-close]').onclick = () => {
        if (Object.keys(drafts).length && !confirm('As-tu téléchargé ton fichier ? Terminer la session efface les réponses de cet onglet.')) return;
        storage.removeItem(identityKey);
        storage.removeItem(draftsKey);
        render();
      };
    } else {
      panel.innerHTML = '<h2>S’identifier avant de répondre</h2><p>Après une actualisation, saisis de nouveau tes informations. Télécharge tes réponses à la fin du travail et remets le fichier via l’ENT.</p><form class="identite-form"><label>Nom <input name="nom" maxlength="80" autocomplete="off" required></label><label>Prénom <input name="prenom" maxlength="80" autocomplete="off" required></label><label>Groupe <input name="groupe" maxlength="40" autocomplete="off" required></label><button class="button" type="submit">Démarrer ma session</button></form>';
      panel.querySelector('form').onsubmit = event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const info = Object.fromEntries(['nom','prenom','groupe'].map(key => [key, String(form.get(key)).trim()]));
        if (Object.values(info).some(value => !value)) return;
        const previous = read(draftsKey);
        const owner = JSON.stringify(Object.values(info).map(value => value.toLocaleLowerCase('fr')));
        const savedOwner = storage.getItem(draftsKey + ':owner');
        if (savedOwner !== owner) storage.removeItem(draftsKey);
        storage.setItem(draftsKey + ':owner',owner);
        const id = previous && savedOwner === owner && storage.getItem(draftsKey + ':id') || crypto.randomUUID();
        storage.setItem(draftsKey + ':id', id);
        storage.setItem(identityKey, JSON.stringify({...info,id}));
        render();
      };
    }
    for (const field of fields) {
      field.disabled = !student;
      field.value = drafts[page]?.[field.id]?.value ?? '';
    }
    if (missionButton) missionButton.disabled = !student;
    if (status) status.textContent = student ? '' : 'Identifie-toi pour saisir tes réponses.';
  }

  for (const field of fields) {
    field.maxLength = 2000;
    field.addEventListener('input', () => {
      if (!student) return;
      const label = field.dataset.question || field.getAttribute('aria-label') || field.id;
      (drafts[page] ??= {})[field.id] = {label, value:field.value};
      storage.setItem(draftsKey,JSON.stringify(drafts));
      if (status) status.textContent = 'Brouillon enregistré dans cet onglet.';
    });
  }
  if (missionButton) missionButton.onclick = event => download(event.currentTarget);
  addEventListener('pageshow',event => { if (event.persisted) render(); });
  render();
})();
