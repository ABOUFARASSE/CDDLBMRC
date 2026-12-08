'use strict';

const $ = id => document.getElementById(id);
const form = $('ouvrir');
const endpoint = 'https://qrkzgapnevjzwkosgsnx.supabase.co/functions/v1/cddlbmrc-reponses';
const titles = {'introduction':'Introduction','cours':'Cours introductif','mission-1':'Mission 1','mission-2':'Mission 2','mission-3':'Mission 3','mission-4':'Mission 4','qcm-1':'QCM — Mission 1','qcm-2':'QCM — Mission 2','qcm-3':'QCM — Mission 3','qcm-4':'QCM — Mission 4','synthese':'Synthèse','application':'Application'};
let code = '';
let requestNumber = 0;
const notice = message => { $('etat').textContent = message; };

async function request(action) {
  const res = await fetch(endpoint,{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({action,code,page:$('mission').value})
  });
  if (res.status === 401) throw new Error('Code enseignant incorrect.');
  if (!res.ok) throw new Error('Service indisponible. Réessayez dans un instant.');
  return res;
}

function element(tag,text) {
  const node=document.createElement(tag);
  node.textContent=text;
  return node;
}

async function refresh() {
  const number = ++requestNumber;
  try {
    const {rows} = await (await request('list')).json();
    if (number !== requestNumber) return;
    form.hidden = true;
    $('espace').hidden = false;
    const target = $('resultats');
    target.replaceChildren();
    const students = new Set(rows.map(row => row.session_id));
    notice(students.size + ' session(s) · Actualisé à ' + new Date().toLocaleTimeString('fr-FR'));
    $('csv').disabled = $('pdf').disabled = !rows.length;
    if (!rows.length) target.append(element('p','Aucune réponse enregistrée pour cette sélection.'));
    for (const row of rows) {
      const article = document.createElement('article');
      article.append(element('h2',row.nom+' '+row.prenom+' · '+titles[row.page]));
      article.append(element('p','Dernier enregistrement à '+new Date(row.updated_at).toLocaleString('fr-FR')));
      const list = document.createElement('dl');
      for (const answer of Object.values(row.answers)) list.append(element('dt',answer.label),element('dd',answer.value));
      article.append(list);
      target.append(article);
    }
  } catch (error) {
    if (number === requestNumber) notice(error.message);
  }
}

form.onsubmit = async event => {
  event.preventDefault();
  code = form.elements.code.value.trim().toUpperCase();
  form.reset();
  await refresh();
  if (form.hidden) {
    setInterval(() => { if (!document.hidden) void refresh(); },15000);
  }
};
for (const [id,title] of Object.entries(titles)) $('mission').add(new Option(title,id));
$('mission').onchange = $('actualiser').onclick = refresh;
$('fermer').onclick = () => location.reload();
for (const format of ['csv','pdf']) {
  $(format).onclick = async () => {
    try {
      const file = await (await request(format)).blob();
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Dossier9-reponses.'+format;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url),10000);
    } catch (error) { notice(error.message); }
  };
}
