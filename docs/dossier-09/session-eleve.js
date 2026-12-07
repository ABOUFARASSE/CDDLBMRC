'use strict';

(() => {
  const identityKey = 'cddlbmrc:d9:identite-v3';
  const workKey = 'cddlbmrc:d9:travail-v3';
  const storage = sessionStorage;
  const endpoint = 'https://qrkzgapnevjzwkosgsnx.supabase.co/functions/v1/cddlbmrc-reponses';
  const page = document.body.dataset.collecte;
  const fields = [...document.querySelectorAll('textarea[data-answer]')];
  const panel = document.getElementById('identification-eleve');
  const status = document.getElementById('save-status');
  const saveButton = document.getElementById('envoyer-reponses');
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload') storage.removeItem(identityKey);

  const read = key => JSON.parse(storage.getItem(key) || 'null');
  let student;
  let timer;
  let sending = false;
  let restoring = false;
  function work() { return read(workKey); }

  async function save(leave = false) {
    if (!student || (sending && !leave)) return false;
    const record = work();
    if (!record || record.student.session !== student.session) return false;
    const pending = Object.entries(record.pages).filter(([,draft]) => draft.pending);
    if (!pending.length) return true;
    if (!leave) sending = true;
    const message = status || panel.querySelector('[role=status]');
    if (message && !leave) message.textContent = 'Enregistrement en cours…';
    try {
      await Promise.all(pending.map(async ([section,draft]) => {
        const response = await fetch(endpoint,{
          method:'POST', headers:{'Content-Type':'application/json'}, keepalive:leave,
          body:JSON.stringify({action:'save',...record.student,page:section,revision:draft.revision,answers:draft.answers})
        });
        if (!response.ok) throw new Error('Enregistrement impossible');
        if (leave) return;
        const latest = work();
        if (latest?.student.session === record.student.session && latest.pages[section]?.revision === draft.revision) {
          latest.pages[section].pending = false;
          storage.setItem(workKey,JSON.stringify(latest));
        }
      }));
      if (message && !leave) message.textContent = 'Réponses enregistrées sur la plateforme.';
      return true;
    } catch {
      if (message && !leave) message.textContent = 'Envoi en attente. Tes réponses restent dans cet onglet. Réessaie quand la connexion revient.';
      return false;
    } finally {
      if (!leave) {
        sending = false;
        if (work()?.student.session === record.student.session && pending.some(([section,draft]) => work().pages[section]?.revision !== draft.revision)) schedule();
      }
    }
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => void save(), 900);
  }

  function render() {
    student = read(identityKey);
    if (student) {
      panel.innerHTML = '<p class="identite-active"></p><button class="reveal" type="button">Terminer ma session</button><p role="status"></p>';
      panel.querySelector('.identite-active').textContent = 'Session de ' + student.prenom + ' ' + student.nom;
      panel.querySelector('button').onclick = async () => {
        if (!await save()) return;
        storage.removeItem(identityKey);
        storage.removeItem(workKey);
        render();
      };
    } else {
      panel.innerHTML = '<h2>S’identifier avant de répondre</h2><p>Les réponses sont enregistrées au fil du travail. Après une actualisation, saisis de nouveau ton nom et ton prénom.</p><form class="identite-form"><label>Nom <input name="nom" maxlength="80" autocomplete="off" required></label><label>Prénom <input name="prenom" maxlength="80" autocomplete="off" required></label><button class="button" type="submit">Démarrer ma session</button></form>';
      panel.querySelector('form').onsubmit = event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const nom = String(form.get('nom')).trim();
        const prenom = String(form.get('prenom')).trim();
        if (!nom || !prenom) return;
        const existing = work();
        const same = existing && existing.student.nom.toLocaleLowerCase('fr') === nom.toLocaleLowerCase('fr')
          && existing.student.prenom.toLocaleLowerCase('fr') === prenom.toLocaleLowerCase('fr');
        const record = same ? existing : {student:{nom,prenom,session:crypto.randomUUID()},pages:{}};
        storage.setItem(workKey,JSON.stringify(record));
        storage.setItem(identityKey,JSON.stringify(record.student));
        render();
      };
    }
    const answers = student ? work()?.pages[page]?.answers : null;
    restoring = true;
    for (const field of fields) {
      field.disabled = !student;
      field.value = answers?.[field.id]?.value ?? '';
      field.dispatchEvent(new Event('input'));
    }
    restoring = false;
    if (saveButton) saveButton.disabled = !student;
    if (status) status.textContent = student ? '' : 'Identifie-toi pour saisir tes réponses.';
    if (student) schedule();
  }

  for (const field of fields) {
    field.maxLength = 2000;
    field.addEventListener('input', () => {
      if (!student || restoring) return;
      const record = work();
      const draft = record.pages[page] ??= {answers:{},revision:0,pending:false};
      const label = field.dataset.question || field.getAttribute('aria-label') || field.id;
      draft.answers[field.id] = {label:label.slice(0,500),value:field.value};
      draft.revision = Math.max(Date.now(),draft.revision+1);
      draft.pending = true;
      storage.setItem(workKey,JSON.stringify(record));
      if (status) status.textContent = 'Enregistrement en attente…';
      schedule();
    });
  }
  if (saveButton) saveButton.onclick = () => void save();
  addEventListener('pagehide',() => {clearTimeout(timer); void save(true);});
  addEventListener('pageshow', event => {if (event.persisted) render();});
  addEventListener('online', schedule);
  render();
})();
