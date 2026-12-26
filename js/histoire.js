/* Tout le texte du jeu.
   Fils de messages : "@AAAA-MM-JJ HH:MM" fixe la date, "<" reçu, ">" envoyé, "#" note système,
   RÈGLE : avant le 15 novembre 2025, Basile ne met JAMAIS de point. C'est l'indice central.
   "^" accusé de lecture, "![photo]" image, "< Nom | texte" pour un groupe. */
const H = {};

H.fils = {
maman: { nom: 'Maman', ini: 'M', col: '#1f4a6b', txt: `
@2025-03-08 12:40
< Basile, tu as mangé ?
> oui mam
> des pates
< Encore.
> toujours
@2025-06-21 14:05
< J'ai retrouvé la casquette. Il y a encore mon nom de jeune fille dedans.
> ils t avaient pas refait l etiquette apres le mariage ?
< À la gare je suis restée Mademoiselle. C'était plus court à crier.
> mets la ce soir
> on joue a 21h place du marché, judith t emmene
@2025-08-03 05:10
< Vingt-neuf ans. Tu es né à 5 h 10 et le 5 h 14 est parti à l'heure.
@2025-08-03 11:26
> t la seule mere au monde qui a mis l horaire du train sur le faire part
< Il est parti à l'heure.
@2025-10-05 18:30
< Judith dit que je t'ai déjà demandé. Tu viens dimanche ?
> oui mam je viens
> demande moi autant de fois que tu veux
@2025-11-02 19:12
< Tu pars ? Il y a un papier sur mon frigo : « Basile part »
> c moi qui l ai ecrit
> je voulais te le dire en vrai et jai eu peur que t oublies
> ou que t oublies pas
< C'est loin ?
> lisbonne
> le 1er decembre
> y a un studio qui me veut
< Alors il faut partir. Un train, ça ne reste pas à quai.
> le dis pas a judith stp
> je veux lui dire moi
< Je ne dirai rien. Ou alors j'oublierai de ne rien dire.
@2025-11-14 17:12
> on joue ce soir au quai
> je pense a toi
@2025-11-14 17:40
< Joue bien.
@2025-11-19 10:02
< Basile, tu ne réponds pas.
@2025-12-02 16:45
< Judith pleure dans la cuisine et elle dit que ce sont les oignons. Il n'y a pas d'oignons.
@2025-12-24 20:30
< Joyeux Noël, mon grand. J'ai mis ton assiette.
@2026-01-06 09:15
< Je suis dans une maison avec des tilleuls. Chambre 12. Il n'y a pas de quai.
@2026-02-03 21:50
< Tu es là ?
@2026-02-16 21:14
> Je suis là, maman. Excuse-moi pour ce silence, j'ai beaucoup travaillé depuis mon arrivée à Lisbonne.
@2026-02-16 21:31
< Ah.
< Te voilà.
> Le studio est magnifique ; on enregistre un quatuor de Porto cette semaine. Tu me manques.
@2026-02-16 21:40
< Il fait beau ?
> Très beau. On mange dehors en février, tu te rends compte ?
< Couvre-toi quand même.
@2026-02-20 18:22
> ![tram] La vue en sortant du travail.
< C'est jaune. C'est bien, jaune.
< On dirait une carte postale.
@2026-03-11 20:48
< Tu ne m'appelles plus.
> Le réseau est très mauvais dans le studio, maman, et je finis tard. Je préfère t'écrire.
< Écrire, c'est bien aussi. On peut relire.
@2026-04-05 19:03
< Judith est venue. Elle a maigri. Si tu lui parles, dis-lui de manger.
> Je lui dirai.
< Moi, elle ne m'écoute pas. Toi, elle t'entend peut-être.
@2026-05-08 22:10
< Est-ce que c'était froid ?
> Quoi donc, maman ?
< Rien. Le train de Lisbonne.
@2026-05-31 09:30
> Bonne fête, maman. Je t'embrasse très fort.
@2026-05-31 10:12
< Tu as mis un point.
> Pardon ?
< Rien. C'est joli, un point.
@2026-06-14 20:20
< On m'a changée de chambre. La 27. On entend la ligne, la nuit, quand le fret passe. À la 12, on n'entendait que les gens.
> C'est mieux, alors ?
< C'est mieux. J'annonce. Personne ne se plaint.
@2026-07-07 21:35
> ![toits] Le soir, depuis la terrasse. J'aimerais que tu voies ça.
< Je vois.
@2026-08-03 05:10
< 5 h 10.
@2026-08-03 05:14
< Le 5 h 14 est parti à l'heure.
@2026-08-03 08:02
> Merci, maman. Trente ans, ça ne me rajeunit pas.
< Non.
@2026-08-03 08:19
< Toi, ça ne te vieillit pas non plus.
@2026-09-20 20:40
< Dis à ta sœur que ce n'est pas un travail, de m'aimer. Elle fait ça comme un travail.
> Elle fait de son mieux, je crois.
< Je sais. Dis-lui que je sais.
@2026-10-18 23:05
< Si tu vois ta sœur, dis-lui qu'elle peut dormir.
> Elle dort mal ?
< Elle écrit tard.
@2026-11-08 21:00
< Quand tu voudras arrêter, tu me préviendras ?
> Arrêter quoi, maman ?
< Lisbonne.
@2026-11-14 20:55
< Bonne nuit, mon Basile. Je n'oublie pas tout, tu sais.` },

maud: { nom: 'Maud', ini: 'Md', col: '#c95f45', txt: `
@2022-09-03 14:10
< je décolle dans 1 h. tu m'en veux
> non
> un peu
> envoie des photos de caribous
@2026-04-12 19:20
< Salut. C'est Maud. Je sais pas si t'as toujours ce numéro. Je suis rentrée de Montréal, j'habite Lyon maintenant
< j'ai retrouvé une clé USB avec vos toutes premières démos. voilà. j'ai pensé à toi
@2026-04-14 23:02
> Bonsoir, Maud. Oui, c'est toujours mon numéro. Quelles démos ?
< « Bonsoir, Maud » ??? t'as pris 40 ans ou quoi
< celle où on entend ta mère annoncer un train. et ton rire à la fin
> Je l'avais oublié, ce rire.
< moi non
@2026-05-02 22:16
< depuis quand tu mets des points-virgules
> Depuis que je vis seul ; il faut bien s'occuper.
< ok c'est drôle. t'étais drôle avant aussi mais moins bien ponctué
@2026-06-19 01:10
< tu dors ?
> Non. Je ne dors plus beaucoup.
< pareil. raconte-moi un truc vrai
@2026-06-19 01:24
> Il y a quelqu'un que j'aurais dû aller chercher, un soir. Je n'y suis pas allé. J'y pense chaque fois que je ferme les yeux.
< c'était qui
> Quelqu'un de ma famille.
< et la personne va bien ?
@2026-06-19 01:58
> Je préfère ne pas en parler.
< ok. je suis là quand même
@2026-08-03 12:30
< joyeux 30, vieux
> Merci, toi.
@2026-08-30 21:44
< on pourrait s'appeler ? juste entendre ta voix
> Je ne peux pas. C'est compliqué.
< t'as quelqu'un ?
> Non.
< t'as perdu ta voix ?
> On peut dire ça.
@2026-10-10 00:37
< je crois que je suis en train de tomber amoureuse d'un mec que j'ai quitté il y a 4 ans. c'est très con
> Ne fais pas ça, Maud.
< trop tard je crois
> Je ne suis pas celui que tu crois.
< personne l'est
@2026-11-06 20:12
< bon. j'ai pris un billet. lyon-lisbonne, dimanche 15, 6 h 40. engueule-moi
< dis quelque chose
< basile ?
@2026-11-09 23:51
> Ne viens pas. S'il te plaît.
< donne-moi une seule bonne raison
@2026-11-14 20:31
< valise bouclée. je viens quand même. si t'es pas à l'arrivée je mangerai des pastéis toute seule et je t'en voudrai jusqu'à ma mort` },

isma: { nom: 'Ismaël', ini: 'I', col: '#2f7a6d', txt: `
@2025-10-04 22:20
< alors le studio ???
> ils me prennent
< FRÈRE
> le dis a personne
> surtout pas juju
< t'as peur de ta sœur à 29 ans
> evidemment
@2025-11-12 19:05
< vendredi balance 18h. t'amènes l'ampli ou je passe avec la caisse
> passe
> mon scoot est mort
< encore. bon ma caisse a les pneus lisses mais on arrive toujours
> rassurant
@2025-11-14 16:20
< je suis en bas
> jdescends`,
 bloque: `
@2025-11-16 04:12
< je sais que tu liras pas
< j'avais besoin de t'écrire quelque part
@2025-11-21 19:30
< c'était aujourd'hui. ta mère avait sa casquette. elle a demandé à tout le monde à quelle heure tu arrivais
@2025-12-01 09:05
< t'aurais dû décoller ce matin
@2026-01-14 02:40
< j'ai dit aux gendarmes que t'avais pris mes clés sur le bar sans demander
< j'ai eu peur. pour l'assurance, pour les pneus. pour ma gueule quoi
< ta sœur croit que t'as volé une caisse en étant bourré. et c'est moi qui lui ai fait croire
@2026-01-14 02:44
< la vérité c'est que tu m'as dit « c'est ma mère » et que je t'ai lancé les clés sans réfléchir. t'avais bu deux demis. t'étais plus clair que moi
< je t'ai même dit « grouille »
@2026-03-02 18:10
< j'ai essayé d'appeler judith. elle raccroche
@2026-05-14 01:20
< 6 mois. j'ai revendu la caisse claire. je peux plus jouer voie b
@2026-08-03 00:01
< 30 ans, connard
@2026-10-12 23:33
< ta sœur m'a écrit. elle a ton tel et elle arrive pas à ouvrir ton appli de démos. six lettres. j'ai pas répondu. si je lui parle il faudra que je lui dise le reste
< c'est évident pourtant. six cordes, six lettres. t'accordais tout comme ça depuis voie b
< tu disais que c'était le seul accordage avec un père dedans
@2026-11-14 12:00
< un an. je passe devant le quai en baissant la tête
< judith, si un jour tu débloques ça : il l'a pas volée, la voiture` },

groupe: { nom: 'VOIE B (répète)', ini: 'B', col: '#143d46', txt: `
@2025-11-10 13:00
< Cléo | on garde « voie b » en dernier ?
> oui
> et on laisse l annonce de ma mere en entier
< Isma | les gens vont encore croire que c'est la sncf
> c la sncf
> c ma mere
@2025-11-14 18:02
< Cléo | balance ok. mangez un truc avant de boire svp
> oui mam
@2025-11-22 11:40
< Cléo | je quitte le groupe. j'arrive pas à le voir s'afficher. pardon
# Cléo a quitté le groupe` },

theo: { nom: 'Théo (cours guitare)', ini: 'T', col: '#b8892b', txt: `
@2025-09-17 17:20
< monsieur c koi la note D deja
> ré
> A la, B si, C do, D ré, E mi, F fa, G sol
> les americains comptent en lettres
> apprends le par coeur ca sert partout
< partout genre ou
> partout
@2025-10-22 18:01
< jarrive pas a jouer votre morceau ca sonne pas pareil
> normal faut desaccorder
> du grave a l aigu : ré la ré sol la ré
< mais cest pas une guitare normale alors
> non
> c la mienne
@2025-11-19 14:10
< on a cours mercredi ?
@2025-11-26 17:32
< ma mere ma dit
< jai appris le morceau quand meme` },

proprio: { nom: 'M. Lenoir (proprio)', ini: 'L', col: '#6b6f7a', txt: `
@2025-09-03 09:00
< Bonjour Basile, bien reçu le loyer. Attention à la batterie électronique après 22 h.
> c le voisin ca
> moi c une guitare
@2025-12-05 09:10
< Bonjour Basile, sauf erreur je n'ai pas reçu le loyer de décembre.
@2025-12-11 18:26
< Votre sœur m'a contacté. Qu'elle garde les clés le temps qu'il faudra.` },
};

H.judith = { nom: 'Judith', ini: 'J', col: '#d8232a', txt: `
@2025-03-11 13:20
> juju faut 600 pour la chaudiere
> c pour maman
< Je te fais un virement. Garde la facture.
@2025-04-02 18:47
< J'ai appelé le chauffagiste. Il n'est jamais venu.
< Basile.
> c t pour le mixage
> jte rembourse
< Tu m'as dit que c'était pour maman.
< Ne me refais plus jamais ça.
@2025-07-16 22:31
> t devant quoi
< Une faute d'accord, page 212.
> tue la
< C'est fait.
@2025-11-09 19:02
< Maman vient de me dire que tu pars vivre à Lisbonne.
< C'était écrit sur son FRIGO, Basile.
> jvoulais te le dire en face
< En un mois, tu n'as pas trouvé ma face ?
> j ai peur de toi quand t as raison
< Moi, je la lave, je la couche, je la cherche dehors la nuit. Toi, tu passes le dimanche et tu es son soleil.
> je sais
< Pars. De toute façon tu n'as jamais été là.
< Et la prochaine fois que tu m'écris, que ce soit pour maman.
@2025-11-14 23:41
> t la ?
@2025-11-14 23:44
> chui trop loin faut que ce soit toi
@2025-11-14 23:46
> c pour maman
^ Vu à 23 h 47` };

/* ---- Téléphone ---- */
H.appels = [
 ['Maud', 'manque', '2026-11-09 23:58', ''],
 ['Maud', 'manque', '2026-11-09 23:56', ''],
 ['Maud', 'manque', '2026-11-09 23:55', ''],
 ['Maman', 'sort', '2025-11-14 23:53', 'sans réponse'],
 ['Judith', 'sort', '2025-11-14 23:49', 'sans réponse'],
 ['Maman', 'entr', '2025-11-14 23:36', '4 min'],
 ['Ismaël', 'entr', '2025-11-14 16:19', '1 min'],
 ['Maman', 'entr', '2025-10-05 18:12', '11 min'],
];
H.voix = {
 'v-repondeur': { t: 'Annonce de Basile', d: 9, l: [[0.1,'Salut, c’est Basile.'],[1.2,'Alors là, soit je joue, soit je dors, soit j’ai perdu mon téléphone.'],[5.9,'Laisse un message, je rappelle.'],[7.5,'Enfin… je rappelle souvent.']] },
 'v-maud': { t: 'Maud', date: '2026-11-09 23:58', d: 23, l: [[0.5,'T’as même pas changé ton annonce…'],[2.4,'Bon. C’est Maud.'],[5.4,'Je sais que tu vas pas décrocher.'],[7.3,'Je voulais juste entendre ta voix, en fait, alors j’ai appelé trois fois pour le répondeur.'],[11.6,'C’est pathétique, hein ?'],[14.2,'Basile, je m’en fous de ce que t’as fait, ou de ce que t’es devenu.'],[17.5,'Je veux juste savoir à qui je parle, le soir.'],[22.2,'Voilà. Salut.']] },
 'v-maman': { t: 'Maman', date: '2025-10-03 15:22', d: 32, l: [[0.1,'Basile, c’est maman. Je t’appelle pour rien.'],[5.5,'J’ai rêvé de la gare.'],[7.7,'Je faisais partir le dernier, tu sais, celui de la voie B, le 23 h 52.'],[14.3,'En vingt-quatre ans, je ne l’ai jamais fait partir en retard.'],[19.9,'Toi, tu regardais par la fenêtre, en pyjama, alors que tu aurais dû dormir.'],[26.1,'Voilà. C’était pour rien.'],[29.2,'Rappelle-moi. Ou rappelle-toi.']] },
 'v-judith1': { t: 'Sans titre, 14 mars', date: '2026-03-14 18:20', d: 42, l: [[0.1,'Quatre mois.'],[3,'Je m’entraîne à faire ta voix. C’est ridicule.'],[7.7,'Je suis dans la voiture, vitres fermées.'],[11.2,'« Allô, mam… »'],[15.7,'Non. Non, je n’y arrive pas.'],[19.6,'Tu avais cette façon de dire « mam », comme si tu rentrais de l’école.'],[26.8,'J’ai ton numéro, j’ai ton téléphone, j’ai tes mots. Et je n’ai pas ta voix.'],[36.3,'Si je la perds, celle-là aussi, il ne restera plus que moi.']] },
 'v-judith2': { t: 'Abribus', date: '2026-11-14 19:38', d: 36, l: [[1.2,'Je suis à l’abribus, devant la gare. Il pleut, évidemment.'],[9,'Je pose ton téléphone sur le banc.'],[12.2,'J’ai laissé le code. C’est ton anniversaire, n’importe qui peut le trouver.'],[21.2,'Je crois que j’ai envie que quelqu’un le trouve.'],[24.6,'Quelqu’un qui ne nous connaît pas.'],[28.5,'Voilà. Moi, je vais marcher un peu.'],[33.6,'Dors bien, Basile.']] },
 'v-basile': { t: 'pour juju', date: '2025-11-15 00:07', d: 40.6, l: [[2,'Juju, c’est moi.'],[3.1,'J’ai pas de réseau, alors je t’enregistre ça, je te l’envoie en arrivant.'],[7,'Maman est à la gare. En chemise de nuit.'],[9.7,'Elle attend le train de 23 h 52, tu l’imagines…'],[12.8,'Elle m’a dit qu’elle bougeait pas.'],[14.4,'Bon. J’ai vu que t’avais vu.'],[17.4,'C’est pas grave.'],[18.4,'Dors. Franchement, dors.'],[20.1,'Ça fait deux ans que c’est toi qui y vas.'],[22.4,'C’est mon tour.'],[24.5,'Et pour Lisbonne, t’avais raison. J’aurais dû te le dire en face.'],[28,'Je vais te le dire en face, là, demain, avec des croissants.'],[32,'Et je mettrai des points.'],[35.6,'Voilà.'],[37,'Point.']] },
 'quai': { t: 'quai', date: '2025-08-30 02:10', d: 93, note: 'guitare seule, joué dans la salle d’attente, fenetre ouverte' },
 'lisbonne': { t: 'sol e sombra', date: '2025-10-11 16:40', d: 91, note: 'essai pour tiago, la note bizarre c expres' },
 'voieb': { t: 'voie b (mix 3)', date: '2025-04-02 11:15', d: 111, note: 'avec l annonce de mam en entier, 600 balles de mixage, ca s entend j espere' },
 'mon-tour': { t: 'c mon tour (demo)', date: '2025-11-12 23:20', d: 120, note: 'pour juju, a lui faire ecouter AVANT de lui dire pour lisbonne', l: [[7.2,'T’as tenu la lampe, t’as tenu la rampe, t’as tenu debout les jours où ça tremble.'],[12.9,'T’as compté les nuits, les cachets, les portes.'],[16.6,'Et moi je chantais. Faut bien que quelqu’un sorte.'],[31.9,'Dans la gare fermée, y a plus que l’horloge.'],[34.9,'Maman fait partir des trains qui n’existent pas.'],[38.7,'Toi, tu vérifies que tout le monde est à bord.'],[42.1,'Et personne vérifie que toi, t’es là.'],[58.4,'Alors pose tes clés, pose la lumière. Laisse la vaisselle, laisse le courrier.'],[64.6,'J’ai jamais su faire les choses à l’heure. Mais celle-là, je l’ai notée.'],[91.9,'Dors, je prends la nuit.'],[95.3,'Dors, je fais le tour.'],[99.1,'C’est pas que je suis grand.'],[102.4,'C’est que c’est mon tour.']] },
};

/* ---- Photos ---- */
H.photos = {
 fenetre: ['2026-10-04 15:10', 'J', 'Chambre 27', 'Prise avec cet appareil. Les Tilleuls, Varenne.'],
 toits: ['2026-07-07 21:33', 'Lisbonne', '', 'Enregistrée depuis le Web. Aucune donnée d’appareil photo.'],
 studio: ['2026-02-16 21:35', 'Lisbonne', '', 'Enregistrée depuis le Web. Aucune donnée d’appareil photo.'],
 tram: ['2026-02-20 18:19', 'Lisbonne', '', 'Capture d’écran d’une page Web. Aucune donnée d’appareil photo.'],
 d17: ['2026-02-08 11:02', 'J', 'D 17', 'Prise avec cet appareil. À 900 m de l’ancienne gare de Saint-Orvan.'],
 sachet: ['2026-01-20 16:42', 'J', 'Rendu', 'Reçue depuis un autre téléphone.'],
 frigo: ['2025-11-02 17:58', '', 'elle va le lire 40 fois', 'Prise avec cet appareil. Cuisine de Maman, Saint-Orvan.'],
 affiche: ['2025-10-28 12:12', '', 'on fait vieux', 'Prise avec cet appareil. Rue des Mariniers, Varenne.'],
 paroles: ['2025-10-06 20:48', '', 'juju a frappé', 'Prise avec cet appareil.'],
 horaires: ['2025-09-21 16:30', '', 'trouvé dans la remise, elle connait tout par coeur', 'Prise avec cet appareil. Ancienne gare de Saint-Orvan.'],
 casquette: ['2025-06-21 14:22', '', 'Mademoiselle', 'Reçue de Maman.'],
 scene: ['2025-06-21 22:04', '', 'photo de cléo, on voit que moi pour une fois', 'Reçue de Cléo.'],
 enfants: ['2024-12-25 17:15', '', 'été 2001, juju deja en train de me montrer du doigt', 'Numérisation.'],
};
H.albums = { basile: ['toits','studio','tram','frigo','affiche','paroles','horaires','casquette','scene','enfants'], j: ['fenetre','d17','sachet'] };

/* ---- Notes de Basile ---- */
H.notes = [
 ['liste avant de partir', '2025-11-13 01:02', `vendre le scoot (mort)
dire a isma ✓
dire a mam ✓ (frigo)
dire a juju ✗ ✗ ✗ ✗
lui faire ecouter le morceau d abord
acheter un vrai manteau
non c lisbonne`],
 ['mots de passe (nul)', '2025-05-19 10:40', `tel : mon annif
mail : le nom du groupe colle a l année ou on l a monté, sans espace ni majuscule
demos : ça se joue ça s ecrit pas
arreter de noter les mots de passe ici`],
 ['trucs que dit mam', '2025-10-05 19:20', `« un train ça ne reste pas a quai »
« eloignez vous de la bordure du dimanche »
« j ai oublié ce que j ai oublié donc tout va bien »
« tu regardes la vie comme un qui attend une correspondance »

en faire un morceau un jour
elle oublie, moi je note`],
];

/* ---- Agenda ---- */
H.agenda = [
 ['2026-11-15','M. arrive à Lisbonne, 8 h 10',1],
 ['2026-11-14','Rendre.',1],
 ['2026-11-08','Écrire à maman',1],
 ['2026-10-18','Écrire à maman',1],
 ['2026-08-03','Anniversaire : répondre merci',1],
 ['2026-06-14','Maman change de chambre (de la 12 à la 27)',1],
 ['2026-05-31','Fête des mères : écrire',1],
 ['2026-02-16','Premier message',1],
 ['2025-12-01','LISBONNE !!!!!',0],
 ['2025-11-15','dire a juju en face + croissants',0],
 ['2025-11-14','concert le quai 21h',0],
 ['2025-10-06','envoyer le texte a juju pr les fautes',0],
 ['2025-08-03','moi',0],
];

/* ---- Courrier de Basile ---- */
H.mails = [
 { id:'deces', de:'Nomade Mobile, service successions', dt:'2026-02-09 10:14', ob:'Dossier 4471-S : maintien de la ligne', neuf:1, tx:`Madame Judith JOUVE,

Nous avons bien reçu l'acte de décès de votre frère, <b>M. Basile JOUVE, décédé le 15 novembre 2025</b>. Nous vous présentons nos condoléances.

Conformément à votre demande, la ligne n'est pas résiliée. Elle est maintenue à votre nom, numéro inchangé, à compter de ce jour.

Nous vous rappelons que l'usage de cette ligne vous incombe désormais.

Pour nous dire si ce courrier vous a été utile, répondez OUI.` },
 { id:'pub', de:'ConcertGo', dt:'2026-01-02 08:00', ob:'Basile, votre année en musique', tx:`Bonjour Basile !

En 2025, vous avez écouté 41 200 minutes de musique. C'est plus que 97 % des utilisateurs.

Le 14 novembre a été votre dernier jour d'écoute. Tout va bien ? Revenez, nous vous offrons un mois.` },
 { id:'tiago2', de:'Tiago Faria, Estúdio Alvorada', dt:'2025-12-09 17:30', ob:'On s’inquiète', tx:`Basile,

Nous t'attendons depuis le 1er. J'ai appelé, ça sonne. Ce n'est pas grave si tu as changé d'avis, mais dis-le-nous.

Nous gardons ta place jusqu'à Noël. Ta chaise, personne ne s'assoit dessus.

Tiago` },
 { id:'avion2', de:'Lusavia', dt:'2025-12-02 06:00', ob:'Vous n’étiez pas à bord', tx:`Bonjour M. JOUVE,

Vous ne vous êtes pas présenté à l'embarquement du vol LV 473, Lyon - Lisbonne, du 1er décembre 2025.

Votre billet « aller simple » n'est ni échangeable, ni remboursable.` },
 { id:'avion', de:'Lusavia', dt:'2025-10-20 21:12', ob:'Votre billet : Lyon - Lisbonne, 1er décembre', tx:`Passager : JOUVE BASILE
Vol LV 473, lundi 1er décembre 2025, 11 h 25
Aller simple
Bagage : 1 instrument en cabine (guitare)

Bon voyage !` },
 { id:'deleatur', de:'Judith Jouve', dt:'2025-10-06 21:40', ob:'Re: texte a corriger', tx:`Frérot,

Texte relu : dix virgules et un point manquants, quatre fautes, un « mais » en double. Tu me demandes ce qu'est ce petit gribouillis rouge dans la marge, celui qui ressemble à un huit raté. <b>Ça s'appelle un deleatur.</b> « Que ce soit détruit », en latin. On le trace à côté de ce qui est de trop, et l'imprimeur l'enlève sans laisser de trace.

C'est mon signe préféré. Quinze ans de métier et je n'ai rien trouvé de plus beau que de pouvoir supprimer proprement.

Il parle de qui, ton texte ? De maman ?

Et mets des points, Basile. Un point, c'est de la politesse : ça dit à l'autre qu'on a fini, et qu'il peut respirer.

J.

<i>Le 6 octobre 2025, Basile a écrit :
je mets pas de points pcq j ai jamais fini
ps : devine de qui il parle</i>` },
 { id:'tiago', de:'Tiago Faria, Estúdio Alvorada', dt:'2025-10-02 12:05', ob:'C’est oui', tx:`Cher Basile,

C'est oui, pour l'assistant son. Nous t'attendons le lundi 1er décembre. Il y a une chambre au-dessus du studio, petite, avec une fenêtre très grande.

Nous avons écouté « Voie B » trois fois. La voix de ta mère qui annonce le train, un collègue a pleuré. Un peu. Il dit que c'était la poussière.

Tiago` },
];

/* ---- Session de Judith ---- */
H.journal = [
 ['Rendre', '2026-11-14 18:52', `Maud atterrit demain matin à Lisbonne pour retrouver un homme qui n'existe plus, et c'est moi qui l'ai fabriqué.

J'ai voulu épargner une personne. J'en suis à deux.

J'arrête ce soir. Je vais lui rendre son téléphone, là où il l'a laissé. Il y a neuf cents mètres entre la borne et la gare ; je m'arrêterai à l'abribus, je n'ai jamais réussi à aller jusqu'à la borne de nuit.

Je suis très fatiguée et je n'ai plus peur de rien. C'est cela qui devrait m'inquiéter.`],
 ['Six lettres', '2026-10-11 02:14', `Son application de démos est verrouillée. Une phrase de passe de six lettres. J'ai essayé « judith », « lisboa », « musica », et des choses dont j'ai honte.

Il y a dedans un enregistrement de cette nuit-là. On voit l'heure dans la liste des fichiers récents : 00 h 07. Douze minutes avant. Et pour qui : « pour juju ».

J'ai fini par écrire à Ismaël. Il a vu mon message. Il n'a pas répondu, et je ne peux pas lui en vouloir : je lui ai raccroché au nez tout l'hiver.

Je deviens folle à l'idée que Basile m'ait maudite. Je deviens folle à l'idée de ne jamais le savoir.`],
 ['Ce que je sais de la nuit', '2026-09-14 23:47', `Ce que dit Ismaël : Basile a pris les clés de sa voiture sur le bar, sans demander. Il avait bu.

Ce que dit le rapport : la D 17, 0 h 19, la pluie, à neuf cents mètres de l'ancienne gare.

Ce que disent les gendarmes : maman a été retrouvée à la gare vers 1 h 30, en chemise de nuit, quand ils sont venus lui annoncer et que la maison était vide. « Elle a dû sentir quelque chose. » J'ai laissé dire.

Ce que je n'ai dit à personne : il m'avait écrit. J'habite à dix minutes de la gare. Lui était à vingt-cinq kilomètres.

J'ai mis notre conversation dans les archives, avec un code. <b>Pas l'heure où il a écrit. La minute où je l'ai lu.</b> Je la vois partout, cette minute. Sur le four. Sur le tableau de bord. Tous les soirs, elle revient et elle dure soixante secondes.`],
 ['Maud', '2026-06-19 02:20', `Avec maman, je mens pour elle. Avec Maud, je mens pour moi.

Elle demande comment je vais et je réponds. C'est la seule personne au monde à qui je dise la vérité, et je la lui dis sous le nom d'un mort.

Elle est drôle. Il ne m'avait jamais dit qu'elle était drôle.`],
 ['Le style', '2026-03-01 21:15', `Écrire comme Basile : minuscules, pas d'apostrophes, jamais de point.

Je relis, j'envoie, et il y a un point. Quinze ans de métier : ma main corrige avant moi. J'écris Basile sans fautes ; autant dire que j'écris quelqu'un d'autre.

Maman ne remarque rien. Elle est contente.

Pour Lisbonne, je n'ai rien inventé. J'ai retrouvé son billet, aller simple. Je lui donne la vie qu'il devait avoir. Hier, je me suis surprise à regarder la météo là-bas pour savoir s'il lui fallait un manteau.`],
 ['Trois fois', '2026-02-16 22:05', `Je le lui ai dit trois fois.

La première, le matin du 15 novembre, dans sa cuisine, à côté d'un gendarme qui regardait ses chaussures.

La deuxième, le 21, en boutonnant son manteau. Elle voulait savoir où nous allions, si bien habillées.

La troisième, le 4 janvier, la veille des Tilleuls, parce qu'elle avait mis trois assiettes.

Trois fois le même cri. Pas un cri qui ressemble : le même. La maladie lui prend tout, sauf cela, qu'elle lui rend tout neuf à chaque fois.

Ce soir, j'ai répondu à sa place à lui. « Je suis là, maman. » Elle a écrit : « Te voilà. »

Je ne le lui dirai pas une quatrième fois.`],
 ['3 %', '2026-01-20 17:30', `La gendarmerie m'a rendu son téléphone dans un sachet, avec une étiquette. L'écran est fendu en haut, à droite.

Il restait 3 % de batterie. J'ai regardé le chiffre descendre comme on regarde quelqu'un partir. À 1 %, j'ai branché le chargeur.

C'est idiot, mais j'ai eu l'impression d'arriver à temps, cette fois.`],
];
H.jmails = [
 { id:'fanny', de:'Fanny Delorme', dt:'2026-11-12 22:47', ob:'Je ne devrais pas vous écrire', neuf:1, tx:`Bonsoir Judith,

Je suis l'aide-soignante du soir, aux Tilleuls. Je ne devrais pas vous écrire sur cette adresse.

Votre mère tient un carnet. Je suis tombée dessus en refaisant son lit. Elle n'était pas fâchée. Elle m'a dit : « Vous pouvez le donner à Judith. Mais pas sans la clé. » J'ai photographié les pages et je les ai mises dans vos documents, sur l'Espace famille. Le code à quatre chiffres, c'est elle qui l'a choisi. Elle dit que vous saurez : <b>« C'est l'heure du dernier, voie B. »</b>

Lisez-le, s'il vous plaît. Avant de décider quoi que ce soit.

Fanny` },
 { id:'edition', de:'Hélène Brault, Éditions du Passage', dt:'2026-11-03 09:20', ob:'Épreuves Castaing', neuf:1, tx:`Judith,

J'ai ouvert ton jeu d'épreuves ce matin. Il reste onze coquilles dans le premier chapitre.

En quinze ans, je n'en avais jamais trouvé une seule derrière toi. Je ne t'écris pas pour les coquilles.

Appelle-moi quand tu veux. Même tard.

Hélène` },
 { id:'isma', de:'Moi, à Ismaël Haddad', dt:'2026-10-11 02:31', ob:'Une question', tx:`Ismaël,

Je sais que je ne t'ai pas laissé parler. J'ai le téléphone de Basile. Je cherche un mot de passe de six lettres pour ses démos ; tu étais celui qui le connaissait le mieux, je m'en rends compte maintenant.

Je ne te demande rien d'autre.

Judith Jouve` },
 { id:'tilleuls', de:'Résidence Les Tilleuls', dt:'2026-06-12 14:00', ob:'Changement de chambre de Mme Jouve', tx:`Madame,

À sa demande, votre mère quittera la chambre 12 pour la <b>chambre 27</b> le 14 juin. Elle souhaite « entendre passer quelque chose ».

Votre accès à l'Espace famille ne change pas :
Identifiant : odile.jouve
Mot de passe : <b>nom de naissance de la résidente, suivi du numéro de sa chambre à l'entrée</b>, en un seul mot.

La direction` },
 { id:'pv', de:'Gendarmerie, brigade de Varenne', dt:'2026-01-22 11:06', ob:'Procédure 2025/1174 : clôture et restitution', tx:`Madame JOUVE,

L'enquête relative au décès de votre frère est close. Conclusion : perte d'adhérence sur chaussée inondée, D 17, le 15 novembre 2025 à 0 h 19. Vitesse estimée inférieure à la limite. Alcoolémie : 0,22 g/L, sous le seuil légal. Véhicule appartenant à M. Ismaël HADDAD, pneumatiques avant lisses.

Relevé du téléphone remis avec les effets :
– 23 h 36, appel entrant de votre mère, 4 min ;
– trois messages envoyés à un même numéro, le dernier à 23 h 46 ;
– dernier message <b>ouvert par sa destinataire dans la minute suivante</b>.

Ce numéro étant le vôtre, et ces messages n'ayant pas été évoqués lors de votre audition du 17 novembre, vous pouvez la compléter si vous le souhaitez. Cela n'a pas d'incidence sur la procédure.

Major Vidal` },
];
H.forum = { titre: 'Faut-il redire la mort à quelqu’un qui oublie ?', msgs: [
 ['margelle','2026-01-28 01:12','Ma mère a une maladie d’Alzheimer. Mon frère est mort en novembre. Je le lui ai annoncé trois fois. Chaque fois, c’est la première. Est-ce que je dois recommencer quand elle demandera où il est ? Merci de m’avoir lue.',1],
 ['tonton_rené','2026-01-28 07:40','Ma femme réclamait sa sœur tous les jours. Je disais qu’elle était partie faire des courses. Ça fait six ans qu’elle fait des courses. Je dors très bien.'],
 ['nadege_ide','2026-01-28 13:05','Infirmière en gériatrie. Il n’y a pas de règle. On n’est pas obligé de corriger, on n’est pas obligé d’inventer non plus. On peut répondre à l’émotion : « Il te manque. » Et pensez à demander ce qu’elle sait, elle. On oublie souvent de demander.'],
 ['clairette','2026-01-29 22:18','J’ai été la malade, moi (tumeur, opérée depuis). On m’a menti pour mon bien pendant un an. Je le savais. Personne ne m’a demandé si je le savais, alors je faisais semblant, pour les protéger. On était très seuls, tous ensemble.'],
 ['margelle','2026-02-17 00:02','Je l’ai fait. J’ai écrit à sa place. Elle a dormi.',1],
 ['clairette','2026-02-17 08:30','Et vous ?'],
 ['margelle','2026-06-20 03:11','Question pour tonton_rené : et si le mensonge sert à quelqu’un qui n’est pas malade ?',1],
 ['tonton_rené','2026-06-20 07:15','Là, madame, ce n’est plus un mensonge pour l’autre. C’est une maison qu’on se construit. Attention au toit.'],
]};

/* ---- Les Tilleuls ---- */
H.vie = [
 ['2026-11-12','Fanny','Mme Jouve a demandé quel jour on était, puis combien il en restait avant samedi. Elle a rangé son armoire.'],
 ['2026-10-18','Fanny','S’endort tard. Elle attend, dit-elle, « que la petite ait fini d’écrire ».'],
 ['2026-08-03','Karim','Levée à 5 h, habillée, casquette. Elle a demandé la permission d’annoncer un train dans le couloir. On l’a laissée faire. M. Berthier a applaudi.'],
 ['2026-06-14','Karim','Installation chambre 27, côté voie ferrée. Très satisfaite.'],
 ['2026-05-08','Fanny','Atelier jardin. Mme Jouve a voulu savoir si la terre était froide, en novembre. Je n’ai pas su quoi répondre.'],
 ['2026-02-17','Fanny','A montré son téléphone à toute la table du petit déjeuner : « On m’a écrit. » Elle n’a pas dit qui. N’a presque pas parlé de la journée, mais souriait.'],
 ['2026-01-05','Karim','Arrivée de Mme Odile Jouve, chambre 12. Accompagnée de sa fille. N’a pas voulu défaire sa valise : « Je suis en correspondance. »'],
];
H.carnet = [
 `<h3>À LIRE TOUS LES MATINS</h3><p class="r">(s’asseoir d’abord)</p><p>Je m’appelle Odile. Je suis aux Tilleuls, chambre <s>12</s> 27.</p><p>J’ai une maladie qui efface.</p><p>Basile est mort. Le 15 novembre, sur la route. C’est vrai. J’ai déjà pleuré.</p><p><u>Ne pas demander à Judith.</u> Elle l’a déjà dit trois fois.</p>`,
 `<h3>17 février</h3><p>Hier soir, Basile m’a écrit. Il a mis des points partout.</p><p>Basile n’a jamais mis un point de sa vie.</p><p>C’est Judith.</p><p>Elle a écrit : je suis là, maman. Avec sa bouche, elle ne me dit jamais ça. Elle dit : tu as pris tes cachets ?</p>`,
 `<h3>RÈGLE</h3><p>Quand Basile écrit, c’est Judith.</p><p><u>Répondre quand même.</u></p><p>Ne pas lui dire que je sais. Ça lui fait du bien d’être lui.</p><p>Et moi, ça me fait du bien de lui parler, à elle. On ne se parlait plus. On s’organisait.</p>`,
 `<h3>En mai</h3><p>Chaque matin j’ouvre ce carnet, et je l’apprends.</p><p>Judith croit qu’elle me l’épargne. Je ne lui ai pas dit que je me l’annonce moi-même.</p><p>J’ai toujours eu une bonne voix pour les annonces.</p>`,
 `<h3>Ce que j’ai fait</h3><p>Ce soir-là, je suis allée ouvrir la gare. J’étais en chemise. J’ai appelé Basile, parce que le dernier n’était pas affiché.</p><p>Il a dit : bouge pas mam, j’arrive.</p><p>Je n’ai pas bougé.</p><p>C’est moi qui l’ai fait venir.</p><p>Judith croit que c’est elle. Un dimanche, elle s’est endormie dans mon fauteuil et elle a dit : je l’ai vu, je ne suis pas venue. Il faudra le lui dire avant que je l’oublie. Je n’y arrive pas. Je l’écris à Basile, de travers, pour qu’elle le lise.</p>`,
 `<h3>Pour Judith</h3><p>Ma Judith,</p><p>si tu lis ça, c’est que tu as trouvé l’heure.</p><p>Ce n’est pas toi. Ce n’est pas moi. C’est la pluie.</p><p>J’ai mis un an à écrire cette phrase et je vais la perdre. Garde-la, toi qui gardes tout.</p><p>Tu peux t’arrêter d’écrire.<br>Tu peux venir, à la place.</p><p>Maman.</p><p class="r">J’ai mis des points partout.</p>`,
];

/* ---- Verrous ---- */
H.verrous = {
 tel:   { nom:'Téléphone verrouillé', n:4, ok:['0308'], ind:['Sur un vrai téléphone, on peut consulter la fiche d’urgence sans le code.','La fiche d’urgence donne une date de naissance. Un code à quatre chiffres, c’est souvent un jour et un mois.','Basile est né le 3 août : 0308.'] },
 mail:  { nom:'Courrier', sous:'basile.jouve', aide:'Mot de passe', ok:['voieb2019'], ind:['Basile note ses mots de passe dans ses Notes. Mal, mais il les note.','Il faut le nom de son groupe et l’année de sa création. Une affiche donne les deux.','Le groupe s’appelle Voie B, « sur les rails depuis 2019 » : voieb2019.'] },
 j:     { nom:'Session de J.', aide:'Mot de passe', q:'« Mon signe préféré. »', ok:['deleatur'], ind:['Le dessin rouge de cette session apparaît aussi dans la marge d’une feuille de paroles.','Judith a expliqué ce signe à son frère, par courrier, le 6 octobre 2025.','Le signe qui supprime : deleatur.'] },
 archive:{ nom:'Archive', n:4, ok:['2347'], ind:['Judith parle de ce code dans son journal, à la date du 14 septembre.','Ce n’est pas l’heure d’envoi du message, c’est la minute où elle l’a ouvert. La gendarmerie a relevé ces heures.','Dernier message à 23 h 46, ouvert dans la minute suivante : 2347. C’était écrit sur la porte d’entrée.'] },
 famille:{ nom:'Espace famille', sous:'odile.jouve', aide:'Mot de passe', ok:['sarrazin12'], ind:['La résidence a rappelé la règle du mot de passe dans un courrier de juin, sur la session de Judith.','Le nom de naissance d’Odile est cousu dans sa casquette. Et attention : la chambre « à l’entrée », pas celle d’aujourd’hui.','O. Sarrazin, chambre 12 à l’arrivée : sarrazin12.'], pres:{ sarrazin27:'Mot de passe refusé. Rappel : chambre à l’entrée.', jouve12:'Mot de passe refusé. Rappel : nom de naissance.' } },
 carnet:{ nom:'Carnet d’Odile', n:4, ok:['2352'], ind:['Fanny a transmis la question : « C’est l’heure du dernier, voie B. »','Le dernier train de nuit. Odile en parle sur le répondeur de Basile, et les horaires sont en photo.','Le dernier, voie B, partait à 23 h 52 : 2352.'] },
 demos: { nom:'Démos', aide:'Phrase de passe (6 lettres)', ok:['dadgad'], ind:['Ismaël connaît la réponse. Encore faut-il que ses messages arrivent : Judith l’a bloqué, dans ses réglages.','« Six cordes, six lettres » : c’est la façon dont Basile accorde sa guitare. Il l’a donnée à Théo, son élève, avec les noms des notes en lettres.','Ré la ré sol la ré, en lettres : D A D G A D.'], pres:{ relare:'Six cordes, six lettres.', eadgbe:'C’est l’accordage de tout le monde. Pas le sien.' } },
};

/* ---- Pensées de celui ou celle qui a trouvé le téléphone ---- */
H.pensees = {
 debut:'L’écran est fendu, mais il s’allume. Quelqu’un doit bien le chercher.',
 ouvert:'Je regarde juste à qui il appartient, et je le rends.',
 maman:'Sa mère. Il lui écrit de Lisbonne. Alors que fait son téléphone ici ?',
 trou:'Trois mois sans un mot, de novembre à février. Et ensuite, on dirait qu’il a appris à écrire.',
 lisbonne:'Ces photos de Lisbonne viennent toutes d’Internet.',
 appels:'La nuit du 14 novembre 2025, il a appelé sa sœur, puis sa mère. Aucune n’a répondu. Plus un seul appel ensuite.',
 deces:'Il est mort. Depuis un an. Alors qui répond à sa mère ?',
 jouvert:'La même main, le même téléphone. Mais cette fois, c’est elle.',
 rendre:'Elle a posé ce téléphone il y a à peine deux heures. Elle est partie à pied, sous la pluie.',
 archive:'Elle l’a lu. Elle a cru qu’il se moquait d’elle. Il était 23 h 47.',
 isma:'Il ne l’a pas volée. Ismaël ne l’a dit à personne, sauf à un mort.',
 carnet:'Sa mère sait. Depuis le premier soir.',
 demos:'Judith n’a jamais entendu ça.',
 tout:'Chacun d’eux croit que c’est sa faute, et le cache aux deux autres. Je suis le seul endroit où tout se rejoint.',
 pasencore:'Pas encore. Je ne sais ni à qui je répondrais, ni à la place de qui.',
 vu:'Elle voit que j’ai vu.',
};
