'use strict';

const banque = [
  [1, "Combien coûtent la livraison, la mise en service et la reprise demandées par Mme Vidal ?", ["25 €", "40 €", "55 €"], 1, "La livraison coûte 25 € et la mise en service 15 €. La reprise est incluse lorsqu’elle est demandée à la commande. Le total est donc de 25 € + 15 € = 40 €.", "notion"],
  [1, "Dans le document A, quelle condition s’applique à la reprise de l’ancien appareil ?", ["Elle doit être demandée à la commande", "Elle est réservée au retrait en magasin", "Elle coûte 15 € en supplément"], 0, "La reprise est incluse si elle est demandée à la commande. Les 15 € correspondent à la mise en service, une prestation distincte.", "notion"],
  [1, "Quel est le rôle du SMS « prêt à retirer » ?", ["Confirmer la mise à disposition effective en magasin", "Réserver une livraison à domicile", "Confirmer uniquement que le prix a été payé"], 0, "Le SMS informe le client que le produit est prêt au retrait. Une confirmation de commande ou de paiement intervient à une autre étape et ne suffit pas pour l’inviter à se déplacer.", "notion"],
  [1, "Quelle modalité du document A est gratuite ?", ["Le retrait en magasin", "Le point relais", "La livraison à domicile"], 0, "Le retrait est gratuit dans l’offre simulée. Le client assure toutefois le transport, ce qui compte pour un appareil lourd.", "notion"],
  [1, "Pour comparer deux modalités, quelles informations faut-il croiser ?", ["Les contraintes du client et les conditions du service", "Le prix du produit et la marque uniquement", "Le nombre de modalités et le nom du magasin"], 0, "Une option se juge au regard du poids, du transport, du lieu souhaité, du prix et des prestations nécessaires.", "notion"],
  [1, "Quel service doit être ajouté dans la demande pour que l’appareil soit mis en fonctionnement ?", ["La mise en service", "La reprise", "Le retrait"], 0, "La mise en service complète la livraison. La reprise concerne l’ancien appareil et ne met pas le nouveau en fonctionnement.", "notion"],
  [1, "Quel document utiliser pour vérifier qu’une mise en service a réellement eu lieu ?", ["Le compte rendu du prestataire", "Le tableau des tarifs", "La demande initiale du client"], 0, "Le compte rendu indique les prestations réalisées. Le tarif et la demande renseignent l’offre et ce qui était prévu.", "notion"],
  [2, "Quel est le dernier état vérifié de la commande BL-2607 le mardi 8 décembre à 10 h ?", ["Appareil reçu au dépôt à 9 h 30", "Appareil livré chez Mme Vidal à 9 h 30", "Livraison confirmée pour mercredi"], 0, "L’historique de BL-2607 indique une réception au dépôt le 8 décembre à 9 h 30. Cet événement est réalisé. Il ne prouve ni la livraison à domicile ni l’attribution d’un créneau.", "notion"],
  [2, "Que signifie l’estimation « à partir du 9 décembre » ?", ["Un rendez-vous réservé pour le 9 décembre", "Une date de départ indicative, sans créneau réservé", "Une preuve que l’appareil est déjà livré"], 1, "L’expression donne un repère prévisionnel. Un rendez-vous devient confirmé après le choix de la cliente et l’inscription du créneau compatible au planning.", "notion"],
  [2, "À quel moment peux-tu annoncer que jeudi de 14 h à 16 h est confirmé ?", ["Dès que tu vois qu’il est libre", "Après l’accord de Mme Vidal et l’inscription au planning", "Dès que tu retrouves le numéro de commande"], 1, "Un créneau libre peut être proposé. L’accord de la cliente et l’enregistrement au planning permettent de le confirmer et donnent une trace consultable par un collègue.", "notion"],
  [2, "Quelle trace permet au collègue de reprendre la commande après l’appel ?", ["Seulement « cliente jointe »", "Seulement « jeudi »", "La référence, le créneau confirmé et les services prévus"], 2, "La référence identifie le dossier. Le créneau confirmé permet de retrouver le rendez-vous. La livraison, la mise en service et la reprise doivent être mentionnées pour que le prestataire prépare l’intervention complète.", "notion"],
  [2, "Quel exemple correspond à une date effective ?", ["La livraison est estimée pour vendredi.", "Le compte rendu indique que l’appareil a été remis vendredi à 15 h 10.", "Le créneau de vendredi est réservé."], 1, "La date effective correspond à un événement réalisé et tracé. L’estimation annonce une possibilité et la réservation fixe un rendez-vous. Le compte rendu décrit ce qui s’est réellement passé.", "notion"],
  [2, "Quel document indique si le prestataire est libre jeudi à 14 h ?", ["Le planning du prestataire", "La liste des tarifs", "Le justificatif de paiement"], 0, "Le planning associe les dates, les créneaux, la zone et leur disponibilité. Le justificatif ne renseigne que le règlement.", "notion"],
  [2, "Quelle preuve indique une intervention réalisée plutôt que réservée ?", ["Un compte rendu avec l’heure de remise de l’appareil", "Une inscription du rendez-vous au planning", "Un paiement affiché comme reçu"], 0, "Le compte rendu décrit ce qui a effectivement eu lieu. Le planning atteste la réservation et le paiement atteste le règlement.", "notion"],
  [3, "Quelles prestations peut-on clôturer pour BL-2607 ?", ["La livraison et la reprise", "La livraison et la mise en service", "Les trois prestations"], 0, "Le document D confirme la remise du nouvel appareil et la reprise de l’ancien. La mise en service est à replanifier.", "notion"],
  [3, "Pourquoi la mise en service reste-t-elle ouverte ?", ["Un raccord neuf est requis", "Le règlement est en attente", "La livraison a échoué"], 0, "Le raccord neuf est le motif mentionné dans le compte rendu. La livraison a bien eu lieu.", "notion"],
  [3, "À quel service transmettre la demande de nouveau créneau ?", ["Au service planning", "Au service encaissement", "Au point relais"], 0, "La consigne simulée confie la replanification au service planning, qui doit rappeler la cliente.", "notion"],
  [3, "Que contient le message interne minimum selon la consigne ?", ["Référence, motif et demande de nouveau créneau", "Le prix et le moyen de paiement", "Le prénom de la cliente et une formule de politesse"], 0, "La référence permet de retrouver le dossier, le motif explique le blocage et la demande précise l’action attendue.", "notion"],
  [3, "Quel délai peux-tu annoncer à Mme Vidal ?", ["Un rappel au plus tard vendredi à 17 h", "Une installation terminée vendredi à 17 h", "Une reprise le samedi matin"], 0, "Vendredi 17 h est la limite pour le rappel. Le planning proposera un créneau, mais l’intervention elle-même n’est pas encore fixée.", "notion"],
  [3, "Que faut-il écrire dans une trace de relance ?", ["La référence, l’heure, le service contacté et la suite demandée", "Seulement « dossier traité »", "Le prix de vente et la couleur de l’appareil"], 0, "La trace doit permettre à un collègue de savoir quel dossier est concerné, ce qui a été fait et ce qui reste attendu.", "notion"],
  [3, "Quel document permet de distinguer les prestations faites de celles restant à traiter ?", ["Le compte rendu du prestataire", "Le devis initial seul", "L’échéancier du client seul"], 0, "Le compte rendu indique l’état après intervention. Le devis décrit ce qui était prévu et l’échéancier concerne les paiements.", "notion"],
  [4, "Le 12 janvier, combien a été effectivement reçu de M. Neri ?", ["120 €", "240 €", "360 €"], 0, "Seule l’échéance du 12 décembre est marquée « reçu ». Les échéances en attente ou prévues ne sont pas encore des encaissements constatés.", "notion"],
  [4, "Quel montant reste à régler le 12 janvier avant toute nouvelle confirmation ?", ["240 €", "120 €", "360 €"], 0, "Le montant contractuel est de 360 €. Un versement de 120 € est reçu, donc le solde est de 240 €.", "notion"],
  [4, "Le service comptable confirme le versement du 12 janvier. Quel est le nouveau solde ?", ["120 €", "240 €", "0 €"], 0, "Deux versements de 120 € sont désormais reçus, soit 240 €. Le solde est de 360 € − 240 € = 120 €.", "notion"],
  [4, "Quel est le coût total du paiement en trois fois de Mme Armand ?", ["366 €", "360 €", "372 €"], 0, "Le premier versement est de 126 €, puis deux versements de 120 €. Le total est de 366 €, soit 6 € de plus que le comptant.", "notion"],
  [4, "Quel est le coût total du paiement en quatre fois ?", ["372 €", "366 €", "360 €"], 0, "102 € + 3 × 90 € = 372 €. Le surcoût par rapport aux 360 € du comptant est de 12 €.", "notion"],
  [4, "L’extension à 49 € est-elle obligatoire ?", ["Non, l’offre la présente comme facultative", "Oui, pour toute tablette Samsung", "Oui, si la cliente souhaite conserver la garantie légale"], 0, "Le document F précise qu’il s’agit d’une extension commerciale facultative. Elle ne conditionne pas les garanties légales.", "notion"],
  [4, "Quel document consulter pour répondre à une question sur les exclusions ?", ["L’offre ou le contrat de garantie", "L’échéancier du lave-linge", "Le planning du prestataire"], 0, "Le contrat précise le prix, la durée, la couverture et les exclusions. Un échéancier ne décrit que le règlement.", "notion"],
  [1, "Un client veut récupérer un produit ce soir. Le magasin affiche du stock, mais son retrait n’est pas confirmé. Que lui proposes-tu ?", ["Vérifier la préparation et lui indiquer quand attendre la confirmation", "L’inviter à venir dès maintenant puisque le stock est affiché", "Lui conseiller de passer en fin de journée sans vérifier"], 0, "Le stock affiché permet d’envisager le retrait. Le statut de préparation ou le message de mise à disposition permet de confirmer que le déplacement sera utile.", "situation"],
  [1, "Une cliente hésite entre un point relais près de son travail et le retrait en magasin. Quelle question l’aide à choisir ?", ["« Quand pouvez-vous récupérer le colis et quel lieu vous arrange ? »", "« Avez-vous déjà choisi une couleur pour le produit ? »", "« Voulez-vous recevoir la facture par courriel ? »"], 0, "Le lieu et les horaires sont décisifs pour comparer ces deux options. Il faudra ensuite vérifier que le produit est admissible et disponible.", "situation"],
  [1, "Un client peut transporter un téléviseur, mais il souhaite qu’on le mette en service chez lui. Que vérifies-tu en priorité ?", ["Si la mise en service à domicile peut être associée à la modalité choisie et à quel prix", "Si la livraison et la mise en service portent le même nom dans le catalogue", "Si le téléviseur est présenté en rayon pour lui montrer le modèle"], 0, "Le besoin comporte deux étapes, récupérer le produit puis le mettre en service. Les conditions de l’offre indiquent si ces étapes peuvent être organisées séparément.", "situation"],
  [1, "Le point relais préféré d’une cliente ferme avant la fin de sa journée. Quelle réponse est la plus utile ?", ["Proposer une autre option compatible avec ses horaires et vérifier sa disponibilité", "Réserver le relais le plus proche puis lui communiquer ses horaires", "Choisir le service le moins cher selon le tarif affiché"], 0, "Une option pratique doit être accessible au moment où la cliente peut venir. Il faut vérifier cette contrainte avant de recommander un relais ou un retrait.", "situation"],
  [1, "Deux modes de livraison sont possibles. L’un coûte moins cher, l’autre répond mieux aux horaires du client. Que fais-tu ?", ["Présenter les deux options avec leur prix et leur délai pour que le client choisisse", "Recommander le moins cher et expliquer le délai seulement après son accord", "Choisir le plus rapide et annoncer le coût lors du paiement"], 0, "Le client peut décider en connaissance de cause s’il connaît les deux critères et si le conseiller distingue un délai annoncé d’un créneau confirmé.", "situation"],
  [1, "Une cliente demande la reprise d’un ancien appareil au moment de la livraison. Que fais-tu avant de valider ?", ["Vérifier les conditions et inscrire la demande dans la commande", "Lui conseiller de prévenir le livreur à son arrivée", "Ajouter une mise en service pour que l’équipe soit informée"], 0, "La reprise est un service à identifier et à transmettre. L’inscrire dans la commande permet de préparer l’intervention et d’indiquer les conditions exactes à la cliente.", "situation"],
  [1, "Un client souhaite une livraison à domicile, mais ne connaît pas la largeur de son escalier. Quelle est la prochaine étape ?", ["Lui demander de vérifier les dimensions utiles et consulter les conditions de livraison", "Confirmer la livraison, puis laisser l’équipe décider sur place", "Choisir un point relais pour éviter de vérifier l’accès"], 0, "L’accès peut conditionner la livraison. Vérifier les dimensions et la prestation prévue permet d’anticiper une difficulté concrète.", "situation"],
  [1, "Une cliente veut un petit appareil demain et ne possède pas de véhicule. Le point relais est possible et proche. Que vérifies-tu avant de le recommander ?", ["Le délai réel de mise à disposition et les horaires du relais", "Seulement le poids de l’appareil, puisque le relais est proche", "Seulement le montant de la livraison à domicile"], 0, "Une option peut être compatible avec le poids et la distance tout en arrivant trop tard. Le délai et les horaires sont déterminants ici.", "situation"],
  [2, "Le suivi indique « expédié ». Le client demande s’il peut venir retirer sa commande. Que lui réponds-tu ?", ["Elle est en route. Il faut vérifier sa réception et attendre la confirmation de retrait.", "Il peut venir puisque la commande a quitté le dépôt.", "Il faut lui annoncer l’heure d’arrivée du transporteur comme heure de retrait."], 0, "Une expédition décrit un déplacement. Le produit doit ensuite être réceptionné et préparé avant que le retrait puisse être confirmé.", "situation"],
  [2, "Un colis est annoncé pour jeudi, mais le créneau de livraison du client n’apparaît pas au planning. Que fais-tu ?", ["Présenter jeudi comme une estimation et vérifier le planning avant confirmation", "Confirmer jeudi et demander au client de rester disponible toute la journée", "Laisser le client choisir jeudi matin ou jeudi après-midi sans vérifier"], 0, "Une date estimée ne réserve aucun créneau. Vérifier le planning rend la proposition exploitable et évite un déplacement inutile.", "situation"],
  [2, "Le client te communique une référence qui correspond à un autre produit. Que fais-tu d’abord ?", ["Faire préciser la référence sur sa confirmation avant d’annoncer un statut", "Utiliser le numéro donné et communiquer l’état disponible", "Chercher uniquement un article de la même marque"], 0, "Il faut identifier la bonne commande avant de communiquer son état. La confirmation permet de vérifier la référence avec le client.", "situation"],
  [2, "La cliente accepte le créneau de vendredi. À quel moment la confirmation écrite devient-elle utile ?", ["Après avoir enregistré le créneau, pour récapituler l’accord et les services", "Avant de vérifier le planning, pour donner un premier repère écrit", "Après la livraison seulement, pour rappeler le rendez-vous passé"], 0, "La trace écrite suit l’enregistrement de l’accord. Elle rend les modalités et services vérifiables par la cliente et l’équipe.", "situation"],
  [2, "Le planning affiche un créneau libre, mais le véhicule prévu ne dessert pas le quartier du client. Que proposes-tu ?", ["Un autre créneau où la zone et le moyen de livraison sont compatibles", "Le créneau libre et une demande de changement de véhicule le jour même", "Un créneau devant être revalidé après avoir demandé au client de se libérer"], 0, "La disponibilité horaire est un seul critère. La zone doit aussi être couverte avant de prendre un engagement.", "situation"],
  [2, "Une notification annonce « disponible », alors que l’outil indique encore « en préparation ». Quelle action est la plus fiable ?", ["Faire vérifier la disponibilité avec l’équipe chargée du retrait", "Se fier au message reçu et inviter le client à venir", "Utiliser uniquement l’outil et annuler le retrait"], 0, "Les informations se contredisent. Vérifier auprès de l’équipe qui détient le produit permet de donner ensuite une réponse factuelle.", "situation"],
  [2, "Le client ne peut plus être présent au créneau confirmé. Comment gères-tu le suivi ?", ["Chercher un nouveau créneau, obtenir son accord et mettre à jour le planning", "Noter le souhait du client dans un message, puis conserver le créneau actuel", "Réserver le premier créneau libre avant de le recontacter"], 0, "Une modification fiable remplace l’ancien accord par un nouveau, avec une date validée et une trace dans l’outil utilisé par le prestataire.", "situation"],
  [2, "La livraison est prévue demain et le client te dit qu’il sera absent jusqu’à 16 h. Quelle est la première étape ?", ["Vérifier si un créneau compatible existe et reformuler la contrainte du client", "Confirmer le créneau initial puisque la livraison est prévue", "Demander au client de rappeler après 16 h demain"], 0, "Reformuler la contrainte permet de vérifier qu’elle est bien comprise. Consulter le planning permet ensuite de proposer une solution réalisable.", "situation"],
  [3, "Le rapport indique « livré », mais la cliente dit que l’appareil n’est pas installé. Quelle action proposes-tu ?", ["Vérifier séparément la mise en service, puis saisir une action de suivi", "Rechercher d’abord une autre date de livraison", "Clôturer selon le statut général de livraison"], 0, "La livraison et la mise en service sont deux prestations. Une preuve de remise de l’appareil ne prouve pas sa mise en fonctionnement.", "situation"],
  [3, "Une reprise a été prévue, mais le prestataire a noté « accès bloqué ». Que transmets-tu au planning ?", ["La référence, l’obstacle et une demande de replanification avec vérification de l’accès", "Uniquement le constat « non repris », puisque la référence figure déjà dans l’historique", "Le prix de l’ancien appareil et une demande de clôture"], 0, "Le planning doit retrouver le dossier et connaître l’obstacle pour organiser une suite réalisable. L’accès mérite d’être vérifié avant le nouveau passage.", "situation"],
  [3, "Le planning te demande un délai supplémentaire pour trouver un rendez-vous. Que dis-tu au client ?", ["Que la recherche est en cours et à quel moment tu referas le point, si ce délai est vérifié", "Que le prochain rendez-vous aura lieu dans le délai annoncé par le planning", "Que le dossier est terminé puisque le planning le traite déjà"], 0, "Un délai de suivi indique quand des nouvelles seront données. Il ne garantit pas la date de l’intervention.", "situation"],
  [3, "Le prestataire renseigne « montage réalisé », mais ne précise rien sur la mise en service prévue. Que fais-tu ?", ["Demander une preuve ou une confirmation de cette prestation avant de la clôturer", "Considérer que le montage comprend automatiquement la mise en service", "Déclencher une nouvelle livraison pour rouvrir le dossier"], 0, "Chaque prestation se vérifie séparément. Une mention sur le montage ne suffit pas à établir que la mise en service a été exécutée.", "situation"],
  [3, "Tu assures le suivi d’un dossier repris par un collègue demain. Quelle trace est la plus utile ?", ["État constaté, heure de la relance, destinataire et prochaine action attendue", "Résumé général avec le prix et la référence du produit", "Nom du prestataire uniquement, puisqu’il connaît ses interventions"], 0, "Une trace exploitable indique ce qui a été fait et ce qui reste à faire. Le collègue peut reprendre l’action sans reconstituer tout l’historique.", "situation"],
  [3, "Une cliente rappelle avant l’heure convenue pour le prochain contact. Le planning n’a pas encore répondu. Comment réagis-tu ?", ["Expliquer l’état actuel et rappeler le délai convenu, après avoir vérifié le dossier", "Promettre une intervention immédiate pour répondre à son inquiétude", "Ouvrir une nouvelle commande pour accélérer le traitement"], 0, "Une réponse précise donne les faits à jour et l’étape attendue. Ouvrir un second dossier peut disperser les informations.", "situation"],
  [3, "Le prestataire confirme un nouveau créneau, mais le client n’a pas été joint. Qu’enregistres-tu ?", ["« Créneau proposé, accord du client en attente » avec la date de la tentative", "« Créneau confirmé avec le client » puisque le prestataire est disponible", "« Prestation réalisée » car le planning est renseigné"], 0, "La disponibilité du prestataire permet de proposer un rendez-vous. L’accord client et la réalisation correspondent à deux étapes différentes.", "situation"],
  [3, "Le compte rendu et le client donnent des informations différentes sur la reprise. Quelle suite choisis-tu ?", ["Faire vérifier la reprise et laisser la prestation ouverte le temps du contrôle", "Retenir directement la version du compte rendu et clôturer", "Enregistrer une deuxième reprise avant de vérifier la première"], 0, "Les sources se contredisent. Un contrôle évite de clôturer à tort ou d’organiser un doublon.", "situation"],
  [4, "Une commande coûte 300 €. Le dossier affiche 100 € reçus et 100 € en attente. Quel solde annonces-tu à partir des états enregistrés ?", ["200 €", "100 €", "0 €"], 0, "Le solde se calcule en retirant seulement les 100 € reçus. Le versement en attente pourra modifier le solde une fois confirmé.", "situation"],
  [4, "Une offre affiche 200 € comptant ou 80 € aujourd’hui puis deux fois 65 €. Que dis-tu au client ?", ["Le fractionné commence à 80 € et coûte 210 € au total, soit 10 € de plus", "Les deux choix coûtent autant car chaque versement est inférieur à 200 €", "Le fractionné coûte 130 € car le premier versement est séparé"], 0, "Le total du paiement fractionné comprend le premier versement et les deux suivants : 80 + 65 + 65 = 210 €.", "situation"],
  [4, "Une cliente dit que sa banque affiche un débit, mais le magasin affiche encore « en attente ». Quelle réponse apportes-tu ?", ["Expliquer l’état affiché et proposer une vérification de la référence du versement", "Lui demander de payer une deuxième fois avant la vérification", "Annoncer que le dossier a déjà été mis à jour"], 0, "Le débit signalé mérite une vérification. Il faut rapprocher la référence et l’encaissement avant d’actualiser le solde.", "situation"],
  [4, "Un client veut limiter le montant payé aujourd’hui. Comment présentes-tu deux offres de paiement ?", ["Comparer ce qu’il paiera aujourd’hui et ce qu’il paiera au total", "Comparer uniquement les dates des deux derniers versements", "Recommander le total le plus bas sans regarder le premier versement"], 0, "Le premier montant répond à sa priorité immédiate. Le total permet de comprendre le coût complet de son choix.", "situation"],
  [4, "Une fiche commerciale promet une extension. Le client demande si les accessoires sont couverts, mais la fiche est muette. Que fais-tu ?", ["Consulter les clauses avant d’annoncer une prise en charge", "Répondre que tout ce qui se trouve dans la boîte est couvert", "Déduire que les accessoires sont exclus car ils ne sont pas cités sur la fiche"], 0, "L’étendue de la couverture dépend des conditions de l’offre. Une fiche incomplète ne permet pas de trancher.", "situation"],
  [4, "Un client confond une extension payante avec la garantie légale. Comment lui réponds-tu ?", ["Distinguer la garantie légale de la prestation supplémentaire décrite au contrat", "Présenter les deux comme une seule offre à souscrire", "Comparer uniquement leur durée et laisser le client déduire le reste"], 0, "L’extension est une offre commerciale facultative. Le contrat précise la couverture supplémentaire et ses éventuelles exclusions.", "situation"],
  [4, "Le client veut une garantie contre les chutes. L’offre présentée exclut la casse accidentelle. Quel conseil est adapté ?", ["Expliquer l’exclusion et vérifier si une autre offre répond à son besoin", "Recommander l’offre car elle prolonge la durée de couverture", "Suggérer de souscrire puis de demander au service après-vente"], 0, "Une durée supplémentaire ne couvre pas un événement exclu. Il faut partir du risque que le client cherche à couvrir.", "situation"],
  [4, "Deux offres ont le même prix mais des exclusions différentes. Quel document utilises-tu pour conseiller le client ?", ["Les conditions des deux offres, comparées au besoin exprimé", "Les échéanciers de paiement uniquement", "Le résumé de la durée affichée sur l’étiquette"], 0, "À prix égal, la couverture et les exclusions peuvent changer la pertinence de l’offre. Les clauses doivent être comparées au besoin concret du client.", "situation"]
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
  const situations = melanger(indices.filter(i => banque[i][5] === 'situation')).slice(0, 3);
  const notions = melanger(indices.filter(i => banque[i][5] === 'notion')).slice(0, 2);
  const tirage = melanger([...situations, ...notions]);
  return { tirage, ordres: tirage.map(() => melanger([0, 1, 2])), reponses: null };
}

const endpoint = 'https://qrkzgapnevjzwkosgsnx.supabase.co/functions/v1/cddlbmrc-reponses';
const identiteForm = document.getElementById('identite-qcm');
const renvoyer = document.getElementById('renvoyer');
const cleInvite = 'cddlbmrc:d9:qcm:identite-directe';

function lireIdentite(cle) {
  try {
    const valeur = JSON.parse(sessionStorage.getItem(cle));
    return valeur?.nom && valeur?.prenom && valeur?.session ? valeur : null;
  } catch { return null; }
}

function demarrer(eleve) {
  identiteForm.hidden = true;
  const affichee = document.getElementById('identite-affichee');
  affichee.textContent = 'Session de ' + eleve.prenom + ' ' + eleve.nom;
  affichee.hidden = false;
  const changer = document.getElementById('changer-eleve');
  if (!lireIdentite('cddlbmrc:d9:identite-v3')) {
    changer.hidden = false;
    changer.onclick = () => {
      sessionStorage.removeItem(cleInvite);
      location.reload();
    };
  }
  const cle = 'cddlbmrc:d9:qcm-par-mission:v2:' + eleve.session + ':' + mission;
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

  let enCours = false;
  async function transmettre() {
    if (!essai.reponses || essai.transmis || enCours) return;
    enCours = true;
    renvoyer.hidden = true;
    statut.textContent = 'Réponses validées. Transmission à ton enseignant…';
    essai.revision ??= Date.now();
    conserver();
    const answers = Object.fromEntries(essai.tirage.map((id, position) => {
      const [, question, choix] = banque[id];
      return ['qcm-' + id, {label: (position + 1) + '. ' + question, value: choix[essai.reponses[position]]}];
    }));
    try {
      const response = await fetch(endpoint, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        keepalive:true,
        body:JSON.stringify({action:'save',session:eleve.session,nom:eleve.nom,prenom:eleve.prenom,page:'qcm-' + mission,revision:essai.revision,answers})
      });
      if (!response.ok) throw new Error();
      essai.transmis = true;
      conserver();
      statut.textContent = 'Réponses transmises à ton enseignant. Le corrigé reste affiché sous chaque question.';
    } catch {
      statut.textContent = 'Transmission en attente. Tes réponses et ton corrigé restent disponibles dans cet onglet.';
      renvoyer.hidden = false;
    } finally { enCours = false; }
  }

  renvoyer.addEventListener('click', () => void transmettre());
  window.addEventListener('online', () => void transmettre());

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (essai.reponses) return;
    const donnees = new FormData(form);
    if (!essai.tirage.every(id => donnees.has('question-' + id))) return;
    essai.reponses = essai.tirage.map(id => Number(donnees.get('question-' + id)));
    conserver();
    corriger(true);
    void transmettre();
  });
  form.hidden = false;
  if (essai.reponses) {
    corriger();
    if (essai.transmis) statut.textContent = 'Réponses transmises à ton enseignant. Le corrigé est affiché sous chaque question.';
    else void transmettre();
  }
}

const eleve = lireIdentite('cddlbmrc:d9:identite-v3') || lireIdentite(cleInvite);
if (eleve) demarrer(eleve);
else {
  identiteForm.hidden = false;
  identiteForm.addEventListener('submit', event => {
    event.preventDefault();
    const donnees = new FormData(identiteForm);
    const nom = String(donnees.get('nom')).trim();
    const prenom = String(donnees.get('prenom')).trim();
    if (!nom || !prenom) {
      statut.textContent = 'Indique ton nom et ton prénom.';
      return;
    }
    const identite = {nom, prenom, session:crypto.randomUUID()};
    try { sessionStorage.setItem(cleInvite, JSON.stringify(identite)); } catch {}
    statut.textContent = '';
    demarrer(identite);
  });
}
