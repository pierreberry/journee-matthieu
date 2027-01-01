/* Données de l'outil : c'est le seul fichier à modifier pour mettre à jour prix, disponibilités, fiches et activités.
   d (par logement) : [prix total 8 voyageurs 2 nuits, fin d'annulation gratuite], ou ["U"] occupé, ["M3"] minimum 3 nuits, ["?"] non lu. */
(function(){
const WEEKENDS=[
  {id:"04",label:"4 au 6 juin",in:"2027-06-04",out:"2027-06-06"},
  {id:"11",label:"11 au 13 juin",in:"2027-06-11",out:"2027-06-13"},
  {id:"18",label:"18 au 20 juin",in:"2027-06-18",out:"2027-06-20"},
  {id:"25",label:"25 au 27 juin",in:"2027-06-25",out:"2027-06-27"}
];
/* d: prix total 8 voyageurs 2 nuits, ou "U" occupé, "M3" minimum 3 nuits, "?" non lu. Second champ : fin d'annulation gratuite */
const L=[
 {id:"busserolles",name:"Grande maison de famille avec piscine",town:"Busserolles",lon:0.642,lat:45.678,url:"https://www.airbnb.fr/rooms/42617192",
  d:{"04":["U"],"11":["U"],"18":[633,"19 mai"],"25":[633,"26 mai"]},
  rating:"4,81 (78 avis)",beds:"6 chambres, 6 lits doubles + 2 lits superposés",
  tags:[["Marié : chambre à lui","ok"],["Piscine dans le verger, à 400 m","warn"],["Isolation à confirmer","warn"]],
  pts:["Barbecue sur patio couvert, grande table","Salon avec cheminée, climatisation","Linge de lit non fourni (15 € le lit), ménage 80 € en option","Week-end : vendredi 16h à dimanche 16h","Un avis cite un week-end entre motards"],
  acts:{
   "Sur place":[["Salon avec cheminée","Repli en cas de pluie"]],
   "Karting":[["Circuit Karting du Périgord, Teyjat","05 53 56 36 11. Pas de parking sur place d'après la fiche : à demander pour les motos.","teyjat"]],
   "Eau et plein air":[["Étang de Saint-Estèphe","Baignade, laser game en plein air l'été (programme 2024)","stestephe"],["Coutellerie de Nontron","Visite libre et gratuite","nontron"]],
   "S'il pleut":[["Grottes de Villars","Visite en intérieur","villars"],["Centre aquatique L'Ovive","Piscine couverte, Saint-Martial-de-Valette","ovive"]],
   "Caviste":[["Cavistes à Nontron et alentours","Listés par commune, horaires non vérifiés","nontron"],["Cave Julien de Savignac, Brantôme","Dégustation","brantome"]]
  }},
 {id:"saint-saud",name:"Maison 4 étoiles indépendante, luxe campagne",town:"Saint-Saud-Lacoussière",lon:0.84,lat:45.533,url:"https://www.airbnb.fr/rooms/1264568362560042880",
  d:{"04":[1020,"30 mai"],"11":[1020,"6 juin"],"18":["U"],"25":[1020,"20 juin"]},
  rating:"5,0 (20 avis)",beds:"5 chambres, 3 lits 160 + 2 lits 140, 2 canapés-lits",
  tags:[["Marié : chambre à lui","ok"],["Très isolée : 4 ha de forêt","ok"],["Pas de fêtes ni de soirées","bad"]],
  pts:["Piscine chauffée couverte 10×5 m et jacuzzi 6 places","Plancha à gaz, terrasse pour 12","Ping-pong, boulodrome, linge fourni","Verre interdit près de la piscine","Juillet-août : à la semaine"],
  acts:{
   "Sur place":[["Jacuzzi, ping-pong, boulodrome","Deux salons dont un de 25 m² à l'étage"]],
   "Karting":[["Karting de Teyjat","Pas de parking sur place d'après la fiche officielle","teyjat","30 min selon l'annonce"]],
   "Eau et plein air":[["Grand étang (ski nautique, wakeboard)","","","5 min selon l'annonce"],["Accrobranche, étang des Nouailles","","","14 min selon l'annonce"],["Centre équestre d'Augignac","","","15 min selon l'annonce"],["Brantôme, abbaye troglodytique","Balade en ville","brantome","30 min selon l'annonce"]],
   "S'il pleut":[["Grottes de Villars","","villars","22 min selon l'annonce"],["Coutellerie de Nontron","Visite gratuite","nontron","15 min selon l'annonce"]],
   "Caviste":[["Commerces du village","","","2 km selon l'annonce"],["Cave Julien de Savignac, Brantôme","Dégustation","brantome"]]
  }},
 {id:"brassac",name:"Ferme et chalet, piscine et sauna",town:"Grand-Brassac",lon:0.487,lat:45.30,url:"https://www.airbnb.fr/rooms/1256501705900055007",
  d:{"04":["U"],"11":["U"],"18":["U"],"25":[747,"26 mai"]},
  rating:"4,8 (20 avis)",beds:"6 chambres : ferme (2 king + 2 chambres lits simples) et chalet",
  tags:[["Marié : chambre à lui","ok"],["Pas de voisins, 10 acres","ok"],["Hôtes sur place","warn"]],
  pts:["Piscine chauffée (mai à octobre), sauna","Barbecue sur deux terrasses","Billard, ping-pong, tyrolienne","Un avis à 3 étoiles parmi 20"],
  acts:{
   "Sur place":[["Billard, ping-pong, sauna","Repli en cas de pluie"],["Tyrolienne et sentiers VTT","Sur le terrain"]],
   "Karting":[["Karting de Teyjat","","teyjat"]],
   "Eau et plein air":[["Brantôme, abbaye troglodytique","","brantome"]],
   "S'il pleut":[["Château de Bourdeilles","Escape game et réalité virtuelle selon la fiche","bourdeilles"],["Grottes de Villars","Peintures préhistoriques","villars"]],
   "Caviste":[["Cave Julien de Savignac, Brantôme","Dégustation","brantome"]]
  }},
 {id:"yrieix",name:"L'escapade heureuse",town:"Saint-Yrieix-sur-Charente",lon:0.125,lat:45.681,url:"https://www.airbnb.fr/rooms/1558550059773629388",plan:true,
  d:{"04":["U"],"11":[466,"10 juin"],"18":[464,"17 juin"],"25":[470,"24 juin"]},
  rating:"4,85 (20 avis)",beds:"5 chambres",
  tags:[["Plan B","warn"],["Zone résidentielle près d'Angoulême","bad"],["Piscine non clôturée","warn"]],
  pts:["Terrasse couverte, piscine non chauffée","Pas isolé : voisinage proche","Prix barrés par Airbnb : 509, 521 et 532 € avant promotion"],
  acts:{"Sur place":[["Terrasse couverte","Repli partiel"]]}}
];

const FICHE={
 busserolles:{host:"Olivier, Superhôte depuis 7 ans (annonce professionnelle)",cats:[4.4,4.8,4.9,4.9,4.7,4.8],
  couchage:"14 couchages : 6 chambres avec chacune 1 lit double 140 (couette 220×240), plus 2 lits superposés dans une chambre. 3 chambres au rez-de-chaussée, 3 mansardées à l'étage.",
  sdb:"3 salles de bain ou d'eau, 2 WC, baignoire",
  piscine:"Privée, dans le verger à 400 m de la maison (WC sur place), de juin à fin septembre",
  exterieur:"Patio en partie couvert, grande table, chaises longues, barbecue avec ustensiles. Aire de jeux en bois.",
  interieur:"Grand salon avec cheminée (insert à pellets), bar ouvert sur la cuisine, PAC et clim, TV, Wifi, lave-linge, 2 frigos, lave-vaisselle, four, plaques à induction, congélateur",
  regles:"Max 14 voyageurs, 2 animaux, aucune règle « pas de fête » dans le règlement. Week-end du vendredi 16h au dimanche 16h, juillet-août à la semaine.",
  horaires:"Arrivée 16h-20h, départ avant 10h, boîte à clé",
  frais:"Linge de lit non fourni (15 € le lit, ou draps et serviettes en location), ménage 80 € en option (sinon à faire soi-même, liste dans l'annonce)",
  annul:"Gratuite jusqu'au 19 mai, 50 % des nuits jusqu'au 11 juin, puis rien",
  isolation:"Maison de village en pierre, voisinage non précisé. Proche de Busserolles (2 km). Calme cité dans 8 avis. Un avis mentionne un week-end entre motards.",
  plus:["Pas d'interdiction de fêtes dans le règlement","Superhôte très réactif, avis récents excellents","6 vraies chambres doubles : marié seul sans problème","Prix le plus bas des trois isolées (633 €, soit 79 € par personne à 8)"],
  moins:["Propreté notée 4,4, la plus basse","Piscine à 400 m : on y va à pied ou en voiture","Linge de lit en supplément","Pas de détecteur de monoxyde de carbone","Pas de sèche-linge"],
  questions:["Distance réelle des voisins, bruit de moto OK le soir ?","Place pour garer 4 à 8 motos","Piscine ouverte début juin ?","Drap : location groupée pour 8 lits"]},
 "saint-saud":{host:"Cathy, Superhôte depuis 2 ans",cats:[4.9,5.0,5.0,5.0,5.0,4.9],
  couchage:"5 chambres (3 lits queen 160, 2 lits doubles 140) et 2 canapés convertibles au salon. Une chambre au sous-sol avec jacuzzi privé, une au rez-de-chaussée, trois à l'étage. Aucune chambre mitoyenne.",
  sdb:"4 salles de bain, 4 WC, 1 jacuzzi dans une chambre",
  piscine:"Privée, chauffée, couverte, sel, 10×5 m, profondeur 1,10 à 1,60 m, ouverte du 1er mai au 15 septembre. Jacuzzi 6 places abrité. Alarme et abri coulissant.",
  exterieur:"Terrasse avec table pour 12 et store banne, barbecue/plancha à gaz, coin détente abrité avec table pour 8, boulodrome 12×4, ping-pong, recharge véhicule électrique. 4 ha avec rivière.",
  interieur:"2 salons (un de 25 m² à l'étage), cheminée à gaz, bureau fermé, cuisine équipée (lave-vaisselle, 2 frigos, robot cuiseur), buanderie lave et sèche-linge, climatisation par zones, Wifi, rénovée en 2024, 270 m²",
  regles:"Max 12 voyageurs, 2 animaux sur demande, non fumeur, PAS DE FÊTE NI DE SOIRÉE, verre interdit autour de la piscine. Réservation soumise à l'accord de l'hôte (24 h). Juillet-août à la semaine.",
  horaires:"Arrivée 14h-18h, départ avant 11h, remise des clés par la propriétaire",
  frais:"Linge de lit, de bain et torchons fournis, savon et shampoing fournis",
  annul:"Gratuite jusqu'au 20 juin (pour 25-27 juin), puis 50 % des nuits sauf la première jusqu'au 25 juin",
  isolation:"4 ha, forêt et rivière, « sans vis-à-vis ni nuisances sonores » selon l'annonce. Commerces à 4 min. Isolation la plus crédible des cinq.",
  plus:["Isolée et très bien notée (5,0 sur 5 en emplacement)","Piscine couverte chauffée + jacuzzi : marche même s'il pleut","Linge fourni, cuisine très complète","Plancha, terrasse 12, boulodrome, ping-pong"],
  moins:["Le plus cher : 1 020 €, soit 128 € par personne à 8","« Pas de fête ni de soirée » : risque pour un week-end entre amis","Pas de détecteur de monoxyde de carbone annoncé","Accord de l'hôte nécessaire"],
  questions:["Un week-end calme entre amis (barbecue, piscine, motos) est-il accepté ?","Bruit de moto à l'arrivée le vendredi","Arrivée tardive après 18h","Nombre exact de couchages réels pour 8"]},
 brassac:{host:"Lizette, Superhôte depuis 11 ans (annonce professionnelle), les hôtes habitent sur place",cats:[4.8,4.8,5.0,4.9,4.9,4.8],
  couchage:"6 chambres : ferme (lit king à baldaquin, lit king, 2 chambres à 2 lits simples) et chalet attenant (1 king, 1 chambre à 2 lits simples). 2 chambres de la ferme à l'étage.",
  sdb:"Ferme : 2 salles de bain au rez-de-chaussée. Chalet : 1 douche. 3 en tout.",
  piscine:"Privée, chauffée de mai à octobre. Sauna (toute l'année).",
  exterieur:"Deux terrasses avec barbecue, jardin clôturé, table de billard, tyrolienne dans les bois, ping-pong, badminton, trampoline, vélos. 10 acres.",
  interieur:"Poêle à bois, salon ouvert, repas pour 12, TV chaînes françaises et britanniques, poutres de chêne, détecteur de monoxyde de carbone installé",
  regles:"Max 12 voyageurs, 2 animaux, non fumeur, pas de fête ni de soirée, seuls les voyageurs inscrits utilisent les installations. Juillet-août à la semaine. Les hôtes ont 2 chiens, des chats et des chevaux.",
  horaires:"Arrivée 16h-22h, départ avant 10h, arrivée autonome",
  frais:"Linge de lit non précisé dans l'annonce, ménage non précisé : à demander",
  annul:"Gratuite jusqu'au 26 mai, 50 % des nuits jusqu'au 18 juin, puis rien",
  isolation:"« Pas de voisins » dans l'annonce, mais les hôtes vivent sur place : à voir pour les motos et le bruit.",
  plus:["Le plus de jeux : billard, sauna, tyrolienne","Prix intermédiaire : 747 €, soit 93 € par personne à 8","Détecteur de CO présent","Chalet séparé : on peut isoler le marié et les couche-tard"],
  moins:["Règle « pas de fête ni de soirée »","Hôtes sur place","Libre seulement le 25-27 juin","Seulement 2 salles de bain en ferme","Hôtes anglophones : annonce traduite"],
  questions:["Hôtes sur place : tolérance au bruit en soirée ?","Linge de lit et ménage inclus ?","Où garer les motos ?","Chalet et ferme : combien de couchages chacun ?"]},
 yrieix:{host:"Nino, Superhôte depuis 1 an",cats:[4.7,4.8,4.8,4.9,4.8,4.8],
  couchage:"5 chambres de plain-pied. Max 10 voyageurs. Répartition des lits non lue.",
  sdb:"2 pièces d'eau (douches)",
  piscine:"Non chauffée, non sécurisée. Hôte décline toute responsabilité.",
  exterieur:"Grande terrasse couverte sur jardin et piscine, aire de jeux intérieure et extérieure, pique-nique. Barbecue non cité : à vérifier.",
  interieur:"Cuisine ouverte sur salon, lave-vaisselle, four, lave-linge, TV avec streaming. Linge de lit et serviettes fournis. Deux caméras extérieures (portail et terrasse).",
  regles:"Max 10 voyageurs, 1 animal, non fumeur. Pas de règle sur les fêtes dans le règlement.",
  horaires:"Arrivée à partir de 15h, départ avant 12h, boîte à clé",
  frais:"Linge de lit et serviettes fournis",
  annul:"Gratuite jusqu'à la veille 15h (pour le 11 juin), puis toutes les nuits sauf la première",
  isolation:"Zone résidentielle près d'Angoulême : voisinage proche, risque pour le bruit des motos.",
  plus:["Le moins cher : 464 à 470 €, soit environ 58 € par personne","Libre trois week-ends sur quatre","Départ à midi, arrivée tardive facile","Plain-pied"],
  moins:["Pas isolé","Piscine non chauffée et non sécurisée","Seulement 2 salles d'eau","Barbecue non confirmé","Caméras extérieures"],
  questions:["Barbecue disponible ?","Voisins et bruit en soirée","Piscine : température début juin ?"]}
};
const CATN=["Propreté","Précision","Arrivée","Communication","Emplacement","Qualité-prix"];
const POIS={
 teyjat:{n:"Circuit Karting du Périgord, Teyjat",lat:45.591,lon:0.579,cat:"Karting",note:"05 53 56 36 11. Pas de parking sur place d'après la fiche."},
 nontron:{n:"Nontron",lat:45.533,lon:0.677,cat:"Visite",note:"Coutellerie (visite libre et gratuite) et cavistes."},
 brantome:{n:"Brantôme",lat:45.362,lon:0.634,cat:"Visite",note:"Abbaye troglodytique, balade au bord de la Dronne, Cave Julien de Savignac."},
 villars:{n:"Grottes de Villars",lat:45.423,lon:0.768,cat:"S'il pleut",note:"Visite en intérieur, peintures préhistoriques."},
 bourdeilles:{n:"Château de Bourdeilles",lat:45.321,lon:0.579,cat:"S'il pleut",note:"Escape game et réalité virtuelle selon la fiche."},
 stestephe:{n:"Étang de Saint-Estèphe",lat:45.608,lon:0.659,cat:"Baignade",note:"Baignade, laser game en plein air l'été (programme 2024)."},
 ovive:{n:"Centre aquatique L'Ovive",lat:45.513,lon:0.632,cat:"S'il pleut",note:"Piscine couverte, Saint-Martial-de-Valette."},
 berlandie:{n:"Truffière La Berlandie, Coulaures",lat:45.302,lon:0.97,cat:"Truffe",note:"Visites guidées toute l'année sur rendez-vous, dégustation payante. Cavage surtout en hiver : à appeler pour juin.",always:true},
 cave:{n:"Caves de Brantôme (Cave Julien de Savignac)",lat:45.350,lon:0.648,cat:"Caviste",note:"Dégustation. Autres cavistes à Nontron, Thiviers et Mareuil (horaires non vérifiés)."},
 perigueux:{n:"Périgueux : laser game et bowling",lat:45.194,lon:0.709,cat:"S'il pleut",note:"No Limit Laser Game à Boulazac, Snook Bowl Palace. Plus loin, à confirmer."},
 sorges:{n:"Écomusée de la Truffe, Sorges",lat:45.294,lon:0.852,cat:"Truffe",note:"05 53 05 90 11. Visites guidées avec dégustation seulement de juillet à août.",always:true}
};
const TRUFFE=[["Pas de truffe noire en juin","La truffe d'été (mai à août) est moins parfumée : à dire à Matthieu avant."],
 ["Truffière La Berlandie, Coulaures","Visites toute l'année sur rendez-vous. Cavage surtout en hiver : à appeler pour juin.","berlandie"],
 ["Écomusée de la Truffe, Sorges","Visites guidées avec dégustation de juillet à août seulement.","sorges"],
 ["Cavage d'été à Saint-Cyprien","Mardis et mercredis de juillet-août, en Périgord noir : trop loin et pas en juin."]];
window.EVG_DATA={WEEKENDS,L,FICHE,CATN,POIS,TRUFFE,RELEVE:"30 décembre 2026"};
})();
