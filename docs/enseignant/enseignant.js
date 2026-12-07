'use strict';

const $ = id => document.getElementById(id);
const form = $('ouvrir');
const entries = new Map();
const decoder = new TextDecoder();
let privateKey = null;
const bytes = value => Uint8Array.from(atob(value), character => character.charCodeAt(0));
const titles = {'introduction':'Introduction','cours':'Cours introductif','mission-1':'Mission 1','mission-2':'Mission 2','mission-3':'Mission 3','mission-4':'Mission 4','synthese':'Synthèse','application':'Application'};
const notice = message => { $('etat').textContent = message; };

form.onsubmit = async event => {
  event.preventDefault();
  const code = form.elements.code.value.trim().toUpperCase();
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    const response = await fetch('cle-protegee.json');
    if (!response.ok) throw new Error('Clé indisponible');
    const config = await response.json();
    const material = await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);
    const key = await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes(config.salt),iterations:600000,hash:'SHA-256'},material,
      {name:'AES-GCM',length:256},false,['unwrapKey']);
    privateKey = await crypto.subtle.unwrapKey('pkcs8',bytes(config.enc),key,{name:'AES-GCM',iv:bytes(config.iv)},
      {name:'RSA-OAEP',hash:'SHA-256'},false,['unwrapKey']);
    form.reset();
    form.hidden = true;
    $('espace').hidden = false;
    notice('Espace ouvert. Importez les fichiers des élèves.');
    render();
  } catch {
    notice('Ouverture impossible. Vérifiez le code et la connexion.');
  } finally {
    button.disabled = false;
  }
};

async function readFile(file, key) {
  if(file.size > 2000000) throw new Error('Fichier trop volumineux');
  const box = JSON.parse(await file.text());
  if(box.version !== 1) throw new Error('Version inconnue');
  const aes = await crypto.subtle.unwrapKey('raw',bytes(box.key),key,{name:'RSA-OAEP'},{name:'AES-GCM'},false,['decrypt']);
  const data = JSON.parse(decoder.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(box.iv)},aes,bytes(box.data))));
  const {student,drafts,exportedAt} = data;
  if (!student || !drafts || ![student.id,student.nom,student.prenom,student.groupe,exportedAt].every(value=>typeof value==='string' && value.length)) throw new Error('Données invalides');
  const rows = [];
  for(const [section,answers] of Object.entries(drafts)){
    if (!Object.hasOwn(titles,section)) continue;
    for(const answer of Object.values(answers)){
      if (typeof answer?.label !== 'string' || typeof answer.value !== 'string') throw new Error('Réponse invalide');
      if(answer.value.trim()) rows.push({section,question:answer.label,value:answer.value});
    }
  }
  return {student,rows,exportedAt};
}

$('fichiers').onchange = async event => {
  const key = privateKey;
  const files = Array.from(event.currentTarget.files);
  event.currentTarget.value = '';
  let received = 0;
  let errors = 0;
  for(const file of files){
    try {
      const record = await readFile(file,key);
      if(privateKey !== key) return;
      const previous = entries.get(record.student.id);
      if(!previous || previous.exportedAt <= record.exportedAt) entries.set(record.student.id,record);
      received++;
    } catch { errors++; }
  }
  if(privateKey !== key) return;
  const select = $('groupe');
  const current = select.value;
  select.replaceChildren(new Option('Tous les groupes',''));
  for(const group of [...new Set([...entries.values()].map(item=>item.student.groupe))].sort()) select.add(new Option(group,group));
  if([...select.options].some(option=>option.value===current)) select.value=current;
  notice(received+' fichier(s) lu(s) · '+errors+' illisible(s) · '+entries.size+' session(s).');
  render();
};

function selected() {
  const group = $('groupe').value;
  const section = $('mission').value;
  return [...entries.values()].filter(item=>!group || item.student.groupe === group)
    .map(item=>({...item,rows:item.rows.filter(row=>!section || row.section===section)}))
    .filter(item=>item.rows.length)
    .sort((a,b)=>a.student.nom.localeCompare(b.student.nom,'fr'));
}

function element(tag,text) {
  const node=document.createElement(tag);
  node.textContent=text;
  return node;
}

function render() {
  const records = selected();
  const target = $('resultats');
  target.replaceChildren();
  $('csv').disabled = $('pdf').disabled = !records.length;
  if(!records.length) target.append(element('p','Aucune réponse à afficher.'));
  for(const {student,rows} of records){
    const article = document.createElement('article');
    article.append(element('h2',student.nom+' '+student.prenom+' · '+student.groupe));
    const list=document.createElement('dl');
    for(const row of rows) list.append(element('dt',titles[row.section]+' · '+row.question),element('dd',row.value));
    article.append(list);
    target.append(article);
  }
}

for(const [id,title] of Object.entries(titles)) $('mission').add(new Option(title,id));
$('groupe').onchange = $('mission').onchange = render;
$('pdf').onclick = () => window.print();
$('csv').onclick = () => {
  const cell = input => {
    const value = /^[\s]*[=+@-]|^[\t\r]/.test(input) ? "'"+input : input;
    return '"'+value.replaceAll('"','""')+'"';
  };
  const rows = [['Nom','Prénom','Groupe','Activité','Question','Réponse','Export élève']];
  for(const {student,rows:answers,exportedAt} of selected()){
    for(const answer of answers) rows.push([student.nom,student.prenom,student.groupe,titles[answer.section],answer.question,answer.value,exportedAt]);
  }
  const csv = rows.map(row=>row.map(cell).join(';')).join('\r\n');
  const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='Dossier9-reponses.csv';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
};
$('fermer').onclick = () => location.reload();
