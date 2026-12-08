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
  ,[1, "Quelle modalité du document A est gratuite ?", ["Le retrait en magasin", "Le point relais", "La livraison à domicile"], 0, "Le retrait est gratuit dans l’offre simulée. Le client assure toutefois le transport, ce qui compte pour un appareil lourd."],
  [1, "La cliente demande uniquement la livraison du lave-linge. Quel tarif annonces-tu ?", ["25 €", "15 €", "40 €"], 0, "La livraison coûte 25 €. Les 15 € s’ajoutent uniquement lorsque la mise en service est demandée."],
  [1, "Un colis pèse exactement 20 kg. Respecte-t-il la limite de poids du point relais ?", ["Oui, sous réserve des autres conditions de l’offre", "Non, le plafond est fixé à moins de 20 kg", "Oui, mais seulement s’il est livré d’abord à domicile"], 0, "Le document indique un maximum de 20 kg. Un colis de 20 kg respecte ce critère, ce qui ne suffit pas à confirmer sa disponibilité."],
  [1, "Pour comparer deux modalités, quelles informations faut-il croiser ?", ["Les contraintes du client et les conditions du service", "Le prix du produit et la marque uniquement", "Le nombre de modalités et le nom du magasin"], 0, "Une option se juge au regard du poids, du transport, du lieu souhaité, du prix et des prestations nécessaires."],
  [1, "Dans cette simulation, commander sur le site et retirer en magasin mobilise quels éléments ?", ["Le site comme canal de commande et le retrait comme modalité", "Le retrait comme canal de commande et le poids comme modalité", "Deux modalités de livraison à domicile"], 0, "Le site est le moyen par lequel la commande est passée. Le retrait désigne la façon dont le client reçoit le produit."],
  [1, "Quel service doit être ajouté dans la demande pour que l’appareil soit mis en fonctionnement ?", ["La mise en service", "La reprise", "Le retrait"], 0, "La mise en service complète la livraison. La reprise concerne l’ancien appareil et ne met pas le nouveau en fonctionnement."],
  [1, "Quel document utiliser pour vérifier qu’une mise en service a réellement eu lieu ?", ["Le compte rendu du prestataire", "Le tableau des tarifs", "La demande initiale du client"], 0, "Le compte rendu indique les prestations réalisées. Le tarif et la demande renseignent l’offre et ce qui était prévu."],
  [1, "Une cliente veut retirer un produit encombrant et dispose d’un véhicule adapté. Quelle étape manque avant de l’inviter à venir ?", ["Vérifier que le produit est effectivement prêt et que le retrait est confirmé", "Attendre la facture du prestataire à domicile", "Lui annoncer un supplément de mise en service"], 0, "Le document A demande d’attendre le SMS « prêt à retirer ». Un transport possible ne prouve pas que le produit est disponible."],
  [2, "Quel document indique si le prestataire est libre jeudi à 14 h ?", ["Le planning du prestataire", "La liste des tarifs", "Le justificatif de paiement"], 0, "Le planning associe les dates, les créneaux, la zone et leur disponibilité. Le justificatif ne renseigne que le règlement."],
  [2, "Mme Vidal a réglé sa commande. Qu’est-ce que cet état permet d’affirmer ?", ["Le paiement est enregistré", "Le lave-linge est installé", "Le créneau est réservé"], 0, "Le paiement et la livraison sont deux états différents. L’installation et la réservation nécessitent leurs propres preuves."],
  [2, "Pourquoi mercredi de 10 h à 12 h ne peut-il pas être proposé à Mme Vidal ?", ["Elle est disponible à partir de mercredi après-midi", "Le créneau est en zone Est", "Le planning le marque occupé"], 0, "Ce créneau est libre et en zone Ouest, mais il précède la disponibilité indiquée par Mme Vidal."],
  [2, "Pourquoi mercredi de 14 h à 16 h doit-il être écarté ?", ["Il est déjà occupé", "Il est avant la disponibilité de Mme Vidal", "Il est en zone Est"], 0, "Le créneau correspond à l’horaire minimum et à la zone, mais le planning indique qu’il est occupé."],
  [2, "Quelle référence consulter pour suivre le lave-linge de Mme Vidal ?", ["BL-2607", "BL-2608", "Les deux références sans distinction"], 0, "BL-2607 appartient à Mme Vidal. BL-2608 correspond à M. Rivière en zone Est. La référence évite de confondre deux appareils du même type."],
  [2, "Quelle formulation utiliser avant d’avoir l’accord de Mme Vidal ?", ["« Je peux vous proposer jeudi de 14 h à 16 h. »", "« Vous serez livrée jeudi, le rendez-vous est confirmé. »", "« Votre lave-linge a déjà été mis en service. »"], 0, "Jeudi est disponible et peut être proposé. L’accord de la cliente et l’inscription au planning restent nécessaires pour confirmer."],
  [2, "Quelle preuve indique une intervention réalisée plutôt que réservée ?", ["Un compte rendu avec l’heure de remise de l’appareil", "Une inscription du rendez-vous au planning", "Un paiement affiché comme reçu"], 0, "Le compte rendu décrit ce qui a effectivement eu lieu. Le planning atteste la réservation et le paiement atteste le règlement."],
  [3, "Quelles prestations peut-on clôturer pour BL-2607 ?", ["La livraison et la reprise", "La livraison et la mise en service", "Les trois prestations"], 0, "Le document D confirme la remise du nouvel appareil et la reprise de l’ancien. La mise en service est à replanifier."],
  [3, "Pourquoi la mise en service reste-t-elle ouverte ?", ["Un raccord neuf est requis", "Le règlement est en attente", "La livraison a échoué"], 0, "Le raccord neuf est le motif mentionné dans le compte rendu. La livraison a bien eu lieu."],
  [3, "À quelle heure l’appareil a-t-il été remis ?", ["15 h 10", "15 h 15", "16 h 05"], 0, "Le compte rendu indique une livraison à 15 h 10, une reprise à 15 h 15 et un compte rendu établi à 16 h 05."],
  [3, "À quelle heure la reprise a-t-elle été réalisée ?", ["15 h 15", "15 h 10", "16 h 30"], 0, "La reprise a eu lieu à 15 h 15. Il faut relever l’heure de la prestation concernée dans la ligne correspondante."],
  [3, "À quel service transmettre la demande de nouveau créneau ?", ["Au service planning", "Au service encaissement", "Au point relais"], 0, "La consigne simulée confie la replanification au service planning, qui doit rappeler la cliente."],
  [3, "Que contient le message interne minimum selon la consigne ?", ["Référence, motif et demande de nouveau créneau", "Le prix et le moyen de paiement", "Le prénom de la cliente et une formule de politesse"], 0, "La référence permet de retrouver le dossier, le motif explique le blocage et la demande précise l’action attendue."],
  [3, "Quel délai peux-tu annoncer à Mme Vidal ?", ["Un rappel au plus tard vendredi à 17 h", "Une installation terminée vendredi à 17 h", "Une reprise le samedi matin"], 0, "Vendredi 17 h est la limite pour le rappel. Le planning proposera un créneau, mais l’intervention elle-même n’est pas encore fixée."],
  [3, "Vendredi à 17 h 15, aucun rappel n’apparaît. Quelle est la prochaine action ?", ["Relancer le service planning et consigner la relance", "Clôturer la mise en service", "Promettre une intervention le jour même"], 0, "L’heure limite est passée et aucune trace n’apparaît. Il faut demander un retour au planning et dater la relance."],
  [3, "Que faut-il écrire dans une trace de relance ?", ["La référence, l’heure, le service contacté et la suite demandée", "Seulement « dossier traité »", "Le prix de vente et la couleur de l’appareil"], 0, "La trace doit permettre à un collègue de savoir quel dossier est concerné, ce qui a été fait et ce qui reste attendu."],
  [3, "Comment répondre à la cliente qui demande une date d’installation ?", ["Indiquer le délai du rappel et préciser que le créneau sera proposé", "Donner la date de livraison comme date de mise en service", "Dire que l’installation est déjà confirmée"], 0, "Le planning doit encore proposer une date. Le conseiller peut renseigner la cliente sur le prochain contact et son délai."],
  [3, "Dans un autre dossier, la reprise est commandée mais le compte rendu ne la mentionne pas. Que fais-tu ?", ["Demander une vérification au planning ou au prestataire", "Marquer la reprise comme réalisée", "Annuler automatiquement toute la commande"], 0, "Le bon de commande prouve que le service est prévu. Il faut une confirmation de l’exécution avant de le clôturer."],
  [3, "Quel document permet de distinguer les prestations faites de celles restant à traiter ?", ["Le compte rendu du prestataire", "Le devis initial seul", "L’échéancier du client seul"], 0, "Le compte rendu indique l’état après intervention. Le devis décrit ce qui était prévu et l’échéancier concerne les paiements."],
  [3, "Quel message convient pour Mme Vidal ?", ["« Votre appareil a été livré et l’ancien repris. Le planning vous rappellera pour la mise en service. »", "« Tout est fait, vous pouvez fermer le dossier. »", "« La livraison est reportée en raison du raccord. »"], 0, "Le message distingue clairement les deux services réalisés de la mise en service ouverte. Le raccord ne remet pas en cause la livraison."],
  [3, "Dans le suivi, quelle preuve justifie de fermer la mise en service plus tard ?", ["Un compte rendu confirmant la réalisation", "La seule création d’une demande de créneau", "Le dépassement du délai de rappel"], 0, "Une demande ou un dépassement de délai ne prouve pas la réalisation. La clôture s’appuie sur un état effectivement confirmé."],
  [3, "Quel ordre de travail permet un suivi fiable ?", ["Vérifier les états, informer, puis tracer les actions et relancer si nécessaire", "Clôturer, annoncer une date, puis vérifier", "Attendre que la cliente rappelle avant de lire le compte rendu"], 0, "Le conseiller commence par établir les faits, informe les destinataires, puis conserve la trace qui permettra de suivre les actions ouvertes."],
  [4, "Le 12 janvier, combien a été effectivement reçu de M. Neri ?", ["120 €", "240 €", "360 €"], 0, "Seule l’échéance du 12 décembre est marquée « reçu ». Les échéances en attente ou prévues ne sont pas encore des encaissements constatés."],
  [4, "Quel montant reste à régler le 12 janvier avant toute nouvelle confirmation ?", ["240 €", "120 €", "360 €"], 0, "Le montant contractuel est de 360 €. Un versement de 120 € est reçu, donc le solde est de 240 €."],
  [4, "Quelle somme est en attente le 12 janvier ?", ["120 €", "240 €", "Aucune somme"], 0, "L’échéancier indique 120 € en attente le 12 janvier. Les 240 € représentent le solde total avant confirmation."],
  [4, "Quelle est la prochaine échéance après celle du 12 janvier ?", ["Le 12 février pour 120 €", "Le 12 décembre pour 120 €", "Le 12 février pour 240 €"], 0, "La ligne du 12 février indique 120 € prévus. La somme de 240 € représente les deux montants restant à régler avant confirmation."],
  [4, "M. Neri affirme avoir déjà versé la deuxième échéance. Que fais-tu ?", ["Vérifier la référence du règlement et son enregistrement auprès du service compétent", "Compter automatiquement son paiement comme reçu", "Déclarer que le paiement a été refusé"], 0, "L’état « en attente » ne confirme ni un encaissement ni un refus. Le conseiller vérifie avant de mettre à jour le dossier."],
  [4, "Le service comptable confirme le versement du 12 janvier. Quel est le nouveau solde ?", ["120 €", "240 €", "0 €"], 0, "Deux versements de 120 € sont désormais reçus, soit 240 €. Le solde est de 360 € − 240 € = 120 €."],
  [4, "Quel est le coût total du paiement en trois fois de Mme Armand ?", ["366 €", "360 €", "372 €"], 0, "Le premier versement est de 126 €, puis deux versements de 120 €. Le total est de 366 €, soit 6 € de plus que le comptant."],
  [4, "Quel est le coût total du paiement en quatre fois ?", ["372 €", "366 €", "360 €"], 0, "102 € + 3 × 90 € = 372 €. Le surcoût par rapport aux 360 € du comptant est de 12 €."],
  [4, "Quelle formule réduit le plus le montant payé à la commande ?", ["Le quatre fois, avec 102 €", "Le trois fois, avec 126 €", "Le comptant, avec 360 €"], 0, "Les sommes initiales sont 102 €, 126 € et 360 €. La formule en quatre fois minimise le premier versement, mais son coût total est de 372 €."],
  [4, "Quelle formule minimise le coût total ?", ["Le comptant à 360 €", "Le trois fois à 366 €", "Le quatre fois à 372 €"], 0, "Pour comparer le coût total, additionne toutes les échéances. Le comptant a le total le plus bas."],
  [4, "L’extension à 49 € est-elle obligatoire ?", ["Non, l’offre la présente comme facultative", "Oui, pour toute tablette Samsung", "Oui, si la cliente souhaite conserver la garantie légale"], 0, "Le document F précise qu’il s’agit d’une extension commerciale facultative. Elle ne conditionne pas les garanties légales."],
  [4, "Quel risque l’offre de la tablette exclut-elle ?", ["La casse accidentelle", "Toute panne pendant la période supplémentaire", "Toute panne couverte pendant la période supplémentaire"], 0, "Le document F exclut la casse accidentelle. Une chute relève de cette exclusion dans le cas étudié."],
  [4, "Combien de temps supplémentaire l’extension prévoit-elle dans l’exercice ?", ["Une année", "Deux années", "Quarante-neuf mois"], 0, "L’offre couvre une panne pendant une année supplémentaire après les deux premières années, selon les conditions du contrat."],
  [4, "Quel document consulter pour répondre à une question sur les exclusions ?", ["L’offre ou le contrat de garantie", "L’échéancier du lave-linge", "Le planning du prestataire"], 0, "Le contrat précise le prix, la durée, la couverture et les exclusions. Un échéancier ne décrit que le règlement."],
  [4, "Quelle paire d’informations permet d’expliquer correctement les deux offres fractionnées ?", ["Le premier versement et le coût total", "Uniquement le premier versement", "Uniquement le nombre d’échéances"], 0, "Présenter les deux montants permet de distinguer la somme à payer immédiatement du coût complet et d’éclairer le choix de la cliente."]
];

const form = document.getElementById('qcm');
const questions = document.getElementById('questions');
const statut = document.getElementById('statut');
const parametres = new URLSearchParams(location.search);
const missionDemandee = parametres.get('mission');
const ancienRetour = parametres.get('retour');
const mission = /^[1-4]$/.test(missionDemandee || '') ? Number(missionDemandee)
  : /^mission-[1-4]$/.test(ancienRetour || '') ? Number(ancienRetour.at(-1)) : 1;
const lien = document.getElementById('retour');
lien.href = '../mission-' + mission + '/#titre-qcm';
lien.textContent = 'Retour à la mission ' + mission;
document.getElementById('titre').textContent = 'QCM formatif — Mission ' + mission;
document.title = 'QCM formatif — Mission ' + mission + ' · Dossier 9';

function melanger(elements) {
  const copie = [...elements];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function nouveauTirage() {
  const indices = banque.map((_, i) => i).filter(i => banque[i][0] === mission);
  const tirage = melanger(indices).slice(0, 5);
  return { tirage, ordres: tirage.map(() => melanger([0, 1, 2])), reponses: null };
}

let session = 'visiteur';
try { session = JSON.parse(sessionStorage.getItem('cddlbmrc:d9:identite-v3'))?.session || session; } catch {}
const cle = 'cddlbmrc:d9:qcm-par-mission:v1:' + session + ':' + mission;
let essai;
try { essai = JSON.parse(sessionStorage.getItem(cle)); } catch {}
if (!essai || !Array.isArray(essai.tirage) || essai.tirage.length !== 5 ||
    new Set(essai.tirage).size !== 5 || !essai.tirage.every(i => Number.isInteger(i) && banque[i]?.[0] === mission) || !Array.isArray(essai.ordres) || essai.ordres.length !== 5) {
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
  for (const index of essai.ordres[position]) {
    const proposition = choix[index];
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
