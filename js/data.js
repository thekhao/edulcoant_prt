/**
 * data.js — Base de donnees des edulcorants
 * =========================================
 * SOURCE UNIQUE DE VERITE pour tout le site.
 * Les fiches, le quiz et le comparateur lisent tous ce fichier.
 *
 * Pour ajouter un edulcorant : copiez un objet, modifiez les champs, c'est tout.
 *
 * Champs :
 *  - id            : identifiant unique (sans espaces)
 *  - nom           : nom affiche
 *  - emoji         : petite illustration
 *  - type          : "reference" | "naturel" | "artificiel" | "polyol"
 *  - codeE         : numero E (additif) ou "\u2014"
 *  - pouvoirSucrant : pouvoir sucrant relatif au sucre (sucre = 1)
 *  - calories      : kcal par gramme
 *  - ig            : index glycemique approximatif (0 = n'eleve pas la glycemie)
 *  - caries        : "favorise" | "neutre" | "protege"
 *  - resume        : phrase courte d'accroche
 *  - sante         : effets sante, vulgarises et nuances
 *  - production    : comment c'est fabrique
 *  - usage         : ou on le trouve
 *  - dose          : dose journaliere admissible (DJA) ou note
 *  - funFact       : anecdote
 */

const EDULCORANTS = [
	{
		id: "sucre",
		nom: "Sucre (saccharose)",
		emoji: "\uD83E\uDDC2",
		type: "reference",
		codeE: "\u2014",
		pouvoirSucrant: 1,
		calories: 4,
		ig: 65,
		caries: "favorise",
		resume: "La reference : le sucre de table classique.",
		sante: "Apporte de l'energie rapide mais beaucoup de calories. Consomme en exces, il favorise la prise de poids, les caries et le risque de diabete de type 2. Ce n'est pas un edulcorant de substitution : il sert ici de point de comparaison.",
		production: "Extrait de la betterave sucriere ou de la canne a sucre : on presse la plante, on filtre le jus, on le fait cristalliser puis on le raffine.",
		usage: "Partout : patisserie, boissons, confiseries, cuisine quotidienne.",
		dose: "L'OMS recommande de limiter les sucres ajoutes a moins de 10 % (idealement 5 %) des calories quotidiennes.",
		funFact: "Les bacteries de la bouche adorent le sucre : elles le transforment en acide qui attaque l'email des dents."
	},
	{
		id: "stevia",
		nom: "Stevia (glycosides de steviol)",
		emoji: "\uD83C\uDF3F",
		type: "naturel",
		codeE: "E960",
		pouvoirSucrant: 250,
		calories: 0,
		ig: 0,
		caries: "neutre",
		resume: "Une plante qui sucre 250x plus que le sucre, sans calorie.",
		sante: "Consideree sure aux doses normales. N'eleve pas la glycemie, donc interessante pour les personnes diabetiques. Un leger arriere-gout reglisse peut deplaire. Aucune preuve solide de danger.",
		production: "On recolte les feuilles de la plante Stevia rebaudiana, on en extrait les molecules sucrantes (les glycosides de steviol) avec de l'eau, puis on les purifie.",
		usage: "Boissons \"zero\", yaourts, edulcorants de table, certaines patisseries.",
		dose: "DJA : 4 mg/kg de poids corporel et par jour (en equivalent steviol).",
		funFact: "Les peuples Guarani d'Amerique du Sud utilisaient deja la stevia, qu'ils appelaient \"herbe sucree\", il y a des siecles."
	},
	{
		id: "fruitmoine",
		nom: "Fruit du moine (luo han guo)",
		emoji: "\uD83C\uDF48",
		type: "naturel",
		codeE: "\u2014",
		pouvoirSucrant: 175,
		calories: 0,
		ig: 0,
		caries: "neutre",
		resume: "Un fruit asiatique tres sucrant et sans calorie.",
		sante: "Considere sur. Sans calorie et sans effet sur la glycemie. Souvent melange a l'erythritol dans le commerce. Pas d'arriere-gout reglisse contrairement a la stevia.",
		production: "On ecrase le fruit du moine et on en extrait les composes sucrants appeles mogrosides, que l'on concentre et seche.",
		usage: "Edulcorants \"naturels\" en poudre, boissons, produits sans sucre haut de gamme.",
		dose: "Reconnu sur (GRAS) ; pas de DJA stricte, mais consommation raisonnable conseillee.",
		funFact: "Des moines bouddhistes cultivaient ce fruit dans le sud de la Chine, d'ou son surnom de \"fruit du moine\"."
	},
	{
		id: "xylitol",
		nom: "Xylitol",
		emoji: "\uD83E\uDDB7",
		type: "polyol",
		codeE: "E967",
		pouvoirSucrant: 1,
		calories: 2.4,
		ig: 7,
		caries: "protege",
		resume: "Le polyol qui protege activement les dents.",
		sante: "Aussi sucrant que le sucre mais 2x moins calorique et a faible impact glycemique. Surtout, il aide a prevenir les caries. Attention : en grande quantite il a un effet laxatif (ballonnements, diarrhee). TOXIQUE pour les chiens.",
		production: "Obtenu a partir de fibres vegetales (bouleau, rafles de mais) : on transforme le xylane en xylose, puis on l'hydrogene pour obtenir le xylitol.",
		usage: "Chewing-gums et dentifrices \"protection dents\", bonbons sans sucre.",
		dose: "Pas de DJA reglementaire ; effet laxatif possible au-dela d'environ 30-50 g/jour.",
		funFact: "Les bacteries des caries ne savent pas digerer le xylitol : elles \"essaient\", n'y arrivent pas, et finissent par s'affaiblir."
	},
	{
		id: "erythritol",
		nom: "Erythritol",
		emoji: "\u2744\uFE0F",
		type: "polyol",
		codeE: "E968",
		pouvoirSucrant: 0.7,
		calories: 0.2,
		ig: 0,
		caries: "protege",
		resume: "Le polyol presque zero calorie, tres bien tolere.",
		sante: "Quasiment sans calorie et sans effet sur la glycemie. Mieux tolere par l'intestin que les autres polyols car il est en grande partie elimine dans les urines. Ne favorise pas les caries.",
		production: "Produit par fermentation : des levures transforment un sucre (glucose issu du mais) en erythritol, qui est ensuite filtre et cristallise.",
		usage: "Melanges avec stevia ou fruit du moine, patisserie \"keto\", boissons.",
		dose: "Tres bien tolere ; effet digestif beaucoup plus faible que les autres polyols.",
		funFact: "On le trouve naturellement en petite quantite dans des fruits comme le raisin, la poire et le melon."
	},
	{
		id: "sorbitol",
		nom: "Sorbitol",
		emoji: "\uD83C\uDF50",
		type: "polyol",
		codeE: "E420",
		pouvoirSucrant: 0.6,
		calories: 2.6,
		ig: 9,
		caries: "neutre",
		resume: "Un polyol courant, aussi utilise comme humectant.",
		sante: "Faible impact sur la glycemie. Comme les autres polyols, il peut provoquer ballonnements et effet laxatif si on en consomme beaucoup. Ne favorise pas les caries.",
		production: "Obtenu en hydrogenant du glucose (issu du mais ou du ble) : on ajoute de l'hydrogene au sucre pour le transformer en sorbitol.",
		usage: "Chewing-gums, bonbons sans sucre, dentifrices, sirops pharmaceutiques.",
		dose: "Mention obligatoire \"une consommation excessive peut avoir des effets laxatifs\".",
		funFact: "Le sorbitol existe naturellement dans les pommes, les poires et les prunes \u2014 d'ou parfois les maux de ventre quand on en mange beaucoup."
	},
	{
		id: "maltitol",
		nom: "Maltitol",
		emoji: "\uD83C\uDF6C",
		type: "polyol",
		codeE: "E965",
		pouvoirSucrant: 0.9,
		calories: 2.1,
		ig: 35,
		caries: "neutre",
		resume: "Le polyol qui se rapproche le plus du gout et de la texture du sucre.",
		sante: "Gout tres proche du sucre, pratique en patisserie. Son index glycemique est cependant plus eleve que les autres polyols. Effet laxatif possible en exces.",
		production: "Fabrique a partir de sirop de mais ou de ble : on hydrogene le maltose pour obtenir le maltitol.",
		usage: "Chocolats \"sans sucre\", biscuits, confiseries.",
		dose: "Mention obligatoire d'effets laxatifs possibles en cas d'exces.",
		funFact: "C'est le polyol prefere des chocolatiers car il fond et croque presque comme le vrai sucre."
	},
	{
		id: "aspartame",
		nom: "Aspartame",
		emoji: "\uD83E\uDDEA",
		type: "artificiel",
		codeE: "E951",
		pouvoirSucrant: 200,
		calories: 4,
		ig: 0,
		caries: "neutre",
		resume: "L'edulcorant le plus etudie au monde.",
		sante: "Comme on en utilise d'infimes quantites, son apport calorique est negligeable. Juge sur par les agences sanitaires aux doses autorisees. En 2023, le CIRC l'a classe \"peut-etre cancerogene\" (categorie 2B) tout en maintenant la DJA : a dose normale, le risque reste considere comme faible. A eviter en cas de phenylcetonurie (maladie genetique rare).",
		production: "Synthetise en laboratoire en liant deux acides amines presents dans les aliments : l'acide aspartique et la phenylalanine.",
		usage: "Sodas \"light/zero\", desserts alleges, edulcorants de table, medicaments.",
		dose: "DJA : 40 mg/kg/jour \u2014 il faudrait boire enormement de canettes light pour l'atteindre.",
		funFact: "Decouvert par hasard en 1965 par un chimiste qui s'est leche le doigt pour tourner une page... et l'a trouve sucre."
	},
	{
		id: "sucralose",
		nom: "Sucralose",
		emoji: "\uD83E\uDDC1",
		type: "artificiel",
		codeE: "E955",
		pouvoirSucrant: 600,
		calories: 0,
		ig: 0,
		caries: "neutre",
		resume: "Fabrique a partir du sucre, mais 600x plus sucrant.",
		sante: "Tres stable, il resiste a la cuisson, ce qui le rend pratique en patisserie. Le corps ne l'absorbe quasiment pas : 0 calorie, 0 effet glycemique. Considere sur aux doses autorisees ; des recherches se poursuivent sur la cuisson a tres haute temperature.",
		production: "On part du vrai sucre (saccharose) et on remplace 3 groupes par des atomes de chlore : le corps ne reconnait plus la molecule et ne la digere pas.",
		usage: "Boissons, patisseries industrielles, produits alleges qui passent au four.",
		dose: "DJA : 15 mg/kg/jour.",
		funFact: "Decouvert lui aussi par accident, quand un etudiant a confondu \"test\" (tester) et \"taste\" (gouter) une molecule au labo."
	},
	{
		id: "saccharine",
		nom: "Saccharine",
		emoji: "\u2697\uFE0F",
		type: "artificiel",
		codeE: "E954",
		pouvoirSucrant: 350,
		calories: 0,
		ig: 0,
		caries: "neutre",
		resume: "Le tout premier edulcorant artificiel, ne en 1879.",
		sante: "Sans calorie. Un leger arriere-gout metallique a forte dose. Accusee a tort de causer le cancer dans les annees 1970 (sur des rats, a doses enormes) : ces craintes ont depuis ete ecartees pour l'humain et elle est de nouveau jugee sure.",
		production: "Entierement synthetisee en laboratoire a partir de derives du petrole ou du toluene, par une serie de reactions chimiques.",
		usage: "Edulcorants de table (petites pastilles), boissons, melanges avec d'autres edulcorants.",
		dose: "DJA : 5 mg/kg/jour.",
		funFact: "Decouverte par un chimiste qui avait oublie de se laver les mains avant le diner et a trouve son pain anormalement sucre."
	},
	{
		id: "acesulfame",
		nom: "Acesulfame-K",
		emoji: "\uD83D\uDD17",
		type: "artificiel",
		codeE: "E950",
		pouvoirSucrant: 200,
		calories: 0,
		ig: 0,
		caries: "neutre",
		resume: "Souvent associe a l'aspartame pour un gout plus rond.",
		sante: "Sans calorie, stable a la cuisson. Le corps ne le stocke pas : il est elimine intact. Juge sur aux doses autorisees. Souvent melange a d'autres edulcorants pour masquer son leger arriere-gout.",
		production: "Synthetise chimiquement ; le \"K\" indique qu'il contient du potassium (kalium).",
		usage: "Sodas light, produits alleges, en duo avec l'aspartame ou le sucralose.",
		dose: "DJA : 9 mg/kg/jour.",
		funFact: "Decouvert en 1967, encore une fois par un chimiste qui a goute ses doigts par megarde \u2014 un grand classique !"
	},
	{
		id: "cyclamate",
		nom: "Cyclamate",
		emoji: "\uD83E\uDDEB",
		type: "artificiel",
		codeE: "E952",
		pouvoirSucrant: 35,
		calories: 0,
		ig: 0,
		caries: "neutre",
		resume: "Autorise en Europe, mais interdit aux Etats-Unis.",
		sante: "Sans calorie, gout assez proche du sucre. Autorise et juge sur en Europe a faible dose, mais interdit aux Etats-Unis depuis 1969 par precaution apres des etudes anciennes sur des rats. Bon exemple que les regles varient d'un pays a l'autre.",
		production: "Synthetise chimiquement a partir de cyclohexylamine.",
		usage: "Edulcorants de table, boissons (souvent melange a la saccharine).",
		dose: "DJA : 7 mg/kg/jour (Europe).",
		funFact: "C'est l'un des rares additifs autorise d'un cote de l'Atlantique et interdit de l'autre."
	}
];

// Rendre les donnees accessibles aux autres scripts.
window.EDULCORANTS = EDULCORANTS;
