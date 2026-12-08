'use strict';

const banque = [
  [1, 'Mme Vidal souhaite recevoir chez elle son lave-linge de 68 kg. Elle n’a pas de véhicule. Quelle modalité répond à son besoin ?', ['La livraison à domicile', 'Le point relais', 'Le retrait en magasin'], 0,
    'La livraison à domicile accepte le gros électroménager et évite à Mme Vidal de transporter l’appareil. Le point relais est limité à 20 kg et le retrait suppose que la cliente assure le transport.'],
  [1, 'Combien coûtent la livraison, la mise en service et la reprise demandées par Mme Vidal ?', ['25 €', '40 €', '55 €'], 1,
    'La livraison coûte 25 € et la mise en service 15 €. La reprise est incluse lorsqu’elle est demandée à la commande. Le total est donc de 25 € + 15 € = 40 €.'],
  [1, 'Dans le document A, quelle condition s’applique à la reprise de l’ancien appareil ?', ['Elle doit être demandée à la commande', 'Elle est réservée au retrait en magasin', 'Elle coûte 15 € en supplément'], 0,
    'La reprise est incluse si elle est demandée à la commande. Les 15 € correspondent à la mise en service, une prestation distincte.'],
  [1, 'Julien veut retirer sa tablette Samsung de 600 g à proximité de son travail. Le point relais est disponible. Que proposes-tu ?', ['Une livraison à domicile à 25 €', 'Un retrait en magasin avec un supplément de 15 €', 'Le point relais à 5 €'], 2,
    'La tablette pèse 0,6 kg, ce qui respecte la limite de 20 kg du point relais. Cette option correspond au lieu souhaité par Julien et coûte 5 € dans l’offre simulée.'],
  [1, 'Quel est le rôle du SMS « prêt à retirer » ?', ['Confirmer la mise à disposition effective en magasin', 'Réserver une livraison à domicile', 'Confirmer uniquement que le prix a été payé'], 0,
    'Le SMS informe le client que le produit est prêt au retrait. Une confirmation de commande ou de paiement intervient à une autre étape et ne suffit pas pour l’inviter à se déplacer.'],
  [1, 'Quel conseil donner avant la validation de la commande de Mme Vidal ?', ['Garantir la livraison mercredi après-midi', 'Donner le prix des services et expliquer que le créneau sera confirmé après validation', 'Attendre la livraison pour annoncer le coût'], 1,
    'Le document A permet d’annoncer le coût avant l’accord. Le créneau sera confirmé après la validation de la commande. La disponibilité de Mme Vidal est une contrainte à transmettre au planning.'],
  [1, 'Le point relais devient indisponible pour la tablette de Julien. Le magasin prévoit de la recevoir demain. Que lui dis-tu ?', ['De passer demain dès l’ouverture', 'Que la tablette est déjà prête', 'Que le retrait en magasin est une option à confirmer quand le produit sera prêt'], 2,
    'Le retrait en magasin est une solution si elle convient à Julien. Une arrivée prévue reste une estimation. Vérifie le statut et la notification de mise à disposition avant de lui conseiller de venir.'],
  [2, 'Quel est le dernier état vérifié de la commande BL-2607 le mardi 8 décembre à 10 h ?', ['Appareil reçu au dépôt à 9 h 30', 'Appareil livré chez Mme Vidal à 9 h 30', 'Livraison confirmée pour mercredi'], 0,
    'L’historique de BL-2607 indique une réception au dépôt le 8 décembre à 9 h 30. Cet événement est réalisé. Il ne prouve ni la livraison à domicile ni l’attribution d’un créneau.'],
  [2, 'Que signifie l’estimation « à partir du 9 décembre » ?', ['Un rendez-vous réservé pour le 9 décembre', 'Une date de départ indicative, sans créneau réservé', 'Une preuve que l’appareil est déjà livré'], 1,
    'L’expression donne un repère prévisionnel. Un rendez-vous devient confirmé après le choix de la cliente et l’inscription du créneau compatible au planning.'],
  [2, 'Quels créneaux libres peux-tu proposer à Mme Vidal, en zone Ouest et disponible à partir de mercredi après-midi ?', ['Mercredi 10 h–12 h et mercredi 16 h–18 h', 'Mercredi 14 h–16 h et jeudi 14 h–16 h', 'Jeudi 14 h–16 h et vendredi 16 h–18 h'], 2,
    'Les créneaux de jeudi et de vendredi sont libres, en zone Ouest et après le début de disponibilité de la cliente. Mercredi matin est trop tôt, mercredi 14 h–16 h est occupé et mercredi 16 h–18 h concerne la zone Est.'],
  [2, 'Pourquoi « mercredi de 16 h à 18 h » est-il exclu pour Mme Vidal même s’il est libre ?', ['Le planning le réserve à la zone Est', 'Il se situe le matin', 'Il est réservé à la mise en service uniquement'], 0,
    'Le planning indique que ce créneau concerne la zone Est, alors que le dossier BL-2607 est en zone Ouest. La zone doit être vérifiée en plus du jour et de l’horaire.'],
  [2, 'À quel moment peux-tu annoncer que jeudi de 14 h à 16 h est confirmé ?', ['Dès que tu vois qu’il est libre', 'Après l’accord de Mme Vidal et l’inscription au planning', 'Dès que tu retrouves le numéro de commande'], 1,
    'Un créneau libre peut être proposé. L’accord de la cliente et l’enregistrement au planning permettent de le confirmer et donnent une trace consultable par un collègue.'],
  [2, 'Quelle trace permet au collègue de reprendre la commande après l’appel ?', ['Seulement « cliente jointe »', 'Seulement « jeudi »', 'La référence, le créneau confirmé et les services prévus'], 2,
    'La référence identifie le dossier. Le créneau confirmé permet de retrouver le rendez-vous. La livraison, la mise en service et la reprise doivent être mentionnées pour que le prestataire prépare l’intervention complète.'],
  [2, 'Mme Petit arrive à 15 h. Sa commande est « en préparation », avec une disponibilité prévue à 15 h 30. Que peux-tu lui dire ?', ['La commande est encore en préparation. Attendez la confirmation avant de la retirer.', 'Vous pouvez la retirer tout de suite.', 'Elle sera forcément prête à 15 h 30.'], 0,
    'Le statut constaté est « en préparation ». L’heure de 15 h 30 est indicative. La confirmation de mise à disposition, par exemple le SMS, permet de savoir quand le retrait est possible.'],
  [2, 'Quel exemple correspond à une date effective ?', ['La livraison est estimée pour vendredi.', 'Le compte rendu indique que l’appareil a été remis vendredi à 15 h 10.', 'Le créneau de vendredi est réservé.'], 1,
    'La date effective correspond à un événement réalisé et tracé. L’estimation annonce une possibilité et la réservation fixe un rendez-vous. Le compte rendu décrit ce qui s’est réellement passé.']
];

const form = document.getElementById('qcm');
const questions = document.getElementById('questions');
const statut = document.getElementById('statut');
const retour = new URLSearchParams(location.search).get('retour');
if (/^mission-[1-4]$/.test(retour || '')) {
  const lien = document.getElementById('retour');
  lien.href = '../' + retour + '/#titre-qcm';
  lien.textContent = 'Retour à la mission ' + retour.at(-1);
}

function melanger(elements) {
  const copie = [...elements];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function nouveauTirage() {
  const indices = banque.map((_, i) => i);
  const a = melanger(indices.filter(i => banque[i][0] === 1));
  const b = melanger(indices.filter(i => banque[i][0] === 2));
  const extra = melanger([...a.slice(2), ...b.slice(2)])[0];
  return { tirage: melanger([...a.slice(0, 2), ...b.slice(0, 2), extra]), reponses: null };
}

let session = 'visiteur';
try { session = JSON.parse(sessionStorage.getItem('cddlbmrc:d9:identite-v3'))?.session || session; } catch {}
const cle = 'cddlbmrc:d9:qcm-missions12:v1:' + session;
let essai;
try { essai = JSON.parse(sessionStorage.getItem(cle)); } catch {}
if (!essai || !Array.isArray(essai.tirage) || essai.tirage.length !== 5 ||
    new Set(essai.tirage).size !== 5 || !essai.tirage.every(i => Number.isInteger(i) && banque[i])) {
  essai = nouveauTirage();
}
function conserver() {
  try { sessionStorage.setItem(cle, JSON.stringify(essai)); } catch {}
}
conserver();

function texte(tag, contenu) {
  const element = document.createElement(tag);
  element.textContent = contenu;
  return element;
}

for (const [position, id] of essai.tirage.entries()) {
  const [, enonce, choix] = banque[id];
  const bloc = document.createElement('fieldset');
  bloc.append(texte('legend', (position + 1) + '. ' + enonce));
  for (const [index, proposition] of choix.entries()) {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'question-' + id;
    radio.value = String(index);
    radio.required = true;
    label.append(radio, document.createTextNode(proposition));
    bloc.append(label);
  }
  questions.append(bloc);
}

function corriger(focus = false) {
  for (const [position, id] of essai.tirage.entries()) {
    const [, , choix, attendu, explication] = banque[id];
    const bloc = questions.children[position];
    const reponse = essai.reponses[position];
    for (const radio of bloc.querySelectorAll('input')) {
      radio.checked = Number(radio.value) === reponse;
      radio.disabled = true;
    }
    const feedback = document.createElement('div');
    feedback.className = 'feedback';
    feedback.append(
      texte('strong', reponse === attendu ? 'Ta réponse est correcte.' : 'Réponse attendue : ' + choix[attendu] + '.'),
      texte('p', explication)
    );
    bloc.append(feedback);
  }
  form.querySelector('button').hidden = true;
  statut.textContent = 'Réponses validées. Le corrigé expliqué est affiché sous chaque question.';
  if (focus) questions.querySelector('.feedback').scrollIntoView({block:'center'});
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (essai.reponses) return;
  const donnees = new FormData(form);
  if (!essai.tirage.every(id => donnees.has('question-' + id))) return;
  essai.reponses = essai.tirage.map(id => Number(donnees.get('question-' + id)));
  conserver();
  corriger(true);
});
form.hidden = false;
if (essai.reponses) corriger();
