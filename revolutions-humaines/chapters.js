const historical = [
  {
    year: 2006, span: '2006–2009', theme: 'Numérique', color: '#bdf568', ink: '#152600', dark: '#152311',
    title: 'Le monde dans la poche',
    text: 'L’iPhone arrive en 2007, le premier téléphone Android et GitHub en 2008, puis le réseau Bitcoin en 2009. Le téléphone devient un ordinateur de poche. Des développeurs collaborent sur les mêmes projets en ligne et un réseau ouvert permet d’échanger de la monnaie numérique.',
    photo: '01-reel', caption: 'Un iPhone photographié en juillet 2007.',
    source: [['Apple · iPhone','https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/'],['Google · Android','https://opensource.googleblog.com/2008/10/android-open-source-cell-phone.html'],['GitHub · Lancement','https://github.blog/news-insights/we-launched/'],['Bitcoin · Bloc de genèse','https://blockstream.info/block/000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f']]
  },
  {
    year: 2012, span: '2012–2015', theme: 'Cosmos', color: '#a5baff', ink: '#101a3c', dark: '#131b3d',
    title: 'Voir l’invisible',
    text: 'En 2012, le CERN annonce la découverte d’une particule qui sera identifiée comme le boson de Higgs. En septembre 2015, LIGO détecte des ondulations de l’espace-temps produites par la fusion de deux trous noirs. Cette deuxième découverte donne aux astronomes une nouvelle façon d’observer l’Univers.',
    photo: 'ligo', caption: 'Le détecteur LIGO de Hanford, dans l’État de Washington.',
    source: [['CERN · Le boson de Higgs','https://home.cern/science/physics/higgs-boson'],['LIGO · Première détection','https://ligo.org/detections/gw150914/']]
  },
  {
    year: 2017, span: '2012–2017', theme: 'Intelligence artificielle', color: '#d3b1ff', ink: '#26133e', dark: '#27163d',
    title: 'Apprendre aux machines',
    text: 'AlexNet démontre en 2012 l’efficacité de l’apprentissage profond pour reconnaître des images. Docker rend les applications plus faciles à déplacer d’un environnement à l’autre à partir de 2013. En 2017, le Transformer propose une nouvelle façon de traiter des séquences et pose les bases de nombreux modèles de langage.',
    photo: 'calcul', caption: 'Serveurs de calcul du CSIRO. Photo d’illustration.',
    source: [['NeurIPS · AlexNet','https://papers.nips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html'],['Docker · Les débuts','https://www.docker.com/blog/docker-nine-years-young/'],['Google Research · Transformer','https://research.google/pubs/attention-is-all-you-need/']]
  },
  {
    year: 2019, span: '2019', theme: 'Cosmos', color: '#ffb452', ink: '#2c1809', dark: '#1b100b',
    title: 'Le premier portrait d’un trou noir',
    text: 'En avril 2019, l’Event Horizon Telescope publie la première image de l’ombre d’un trou noir. Des radiotélescopes répartis sur la planète ont observé M87* ensemble. L’anneau lumineux entoure une région sombre qui correspond à l’ombre du trou noir.',
    photo: '03-reel', caption: 'M87*, première image publiée par l’Event Horizon Telescope.',
    source: [['ESO · Première image','https://www.eso.org/public/images/eso1907a/']]
  },
  {
    year: 2021, span: '2010–2024', theme: 'Énergie et planète', color: '#a1dda8', ink: '#102d1e', dark: '#102a22',
    title: 'L’électricité change d’échelle',
    text: 'De 2010 à 2024, le coût moyen mondial du kWh produit par les nouvelles grandes centrales solaires photovoltaïques passe de 0,417 à 0,043 dollar, en dollars constants de 2024. Celui de l’éolien terrestre passe de 0,113 à 0,034 dollar. Mesuré séparément, le prix des batteries lithium-ion chute d’environ 90 % par kWh de capacité entre 2010 et 2023.',
    photo: '04-reel', caption: 'Panneaux solaires flottants sur le réservoir de Bedok, à Singapour, en 2021.',
    source: [['IRENA · Coûts de production','https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2025/Jul/IRENA_TEC_RPGC_in_2024_2025.pdf#page=28'],['AIE · Prix des batteries','https://www.iea.org/reports/batteries-and-secure-energy-transitions/executive-summary']]
  },
  {
    year: 2022, span: '2022–2026', theme: 'Intelligence artificielle', color: '#8de8f6', ink: '#082a30', dark: '#0d2731',
    title: 'L’IA entre dans le quotidien',
    text: 'Avec le lancement public de ChatGPT en 2022, écrire une consigne en langage courant devient une façon répandue d’utiliser l’IA générative. Les assistants de code proposent des modifications et certains agents peuvent enchaîner des actions dans des outils.',
    photo: 'serveurs', caption: 'Baies du centre de calcul NERSC. Photo d’illustration.',
    source: [['OpenAI · Lancement de ChatGPT','https://openai.com/index/chatgpt/'],['OpenAI · Exemple d’agent','https://openai.com/index/introducing-chatgpt-agent/'],['GitHub · Agent de code','https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent']]
  },
  {
    year: 2024, span: '2017–2024', theme: 'Santé et vivant', color: '#ffad96', ink: '#421713', dark: '#381b1d',
    title: 'La médecine change d’outils',
    text: 'Les cellules CAR-T font partie des immunothérapies utilisées contre certains cancers. En 2023, deux thérapies géniques contre la drépanocytose sont autorisées aux États-Unis. En 2024, le Nobel de chimie récompense David Baker pour la conception informatique de protéines, et Demis Hassabis et John Jumper pour la prédiction de leur structure avec AlphaFold.',
    photo: '02-reel', caption: 'Schéma des cellules CAR-T, National Cancer Institute.',
    source: [['Nobel Prize · Chimie 2024','https://www.nobelprize.org/prizes/chemistry/2024/press-release/'],['FDA · Thérapies géniques','https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease'],['NCI · Immunothérapie CAR-T','https://www.cancer.gov/about-cancer/treatment/research/car-t-cells']]
  },
  {
    year: 2026, span: '2020–2026', theme: 'Mobilité', color: '#acc6dd', ink: '#12283d', dark: '#162739',
    title: 'Le taxi sans chauffeur',
    text: 'En 2020, Waymo ouvre au public son service sans chauffeur à Phoenix. Les passagers peuvent réserver une course dans la zone desservie. Pour les transports, c’est le passage d’un prototype à un service que des voyageurs utilisent.',
    photo: '05-reel', caption: 'Une voiture Waymo traverse San Francisco en 2025.',
    source: [['Waymo · Ouverture du service à Phoenix','https://waymo.com/blog/2020/10/waymo-is-opening-its-fully-driverless-service-in-phoenix/']]
  }
];
const imagined = [
  {
    year: 2030, theme: 'Alimentation', color: '#ff9c52', ink: '#431603', dark: '#39190c',
    title: 'Un burger au fond du sac',
    text: 'Dans une poche, un Big Mac tient dans une capsule. À côté, deux comprimés de vitamines et un sachet de grillons grillés. Dans cette cantine imaginaire, le menu de midi ressemble au contenu d’une trousse.',
    photo: 'burger', caption: 'Burger en capsule. Illustration de fiction générée pour le site.',
    bridge: 'La consommation d’insectes a déjà une histoire. Le grillon domestique a également fait l’objet d’une évaluation comme nouvel aliment en Europe.',
    source: [['EFSA · Évaluation du grillon domestique','https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2021.6779']]
  },
  {
    year: 2034, theme: 'Mobilité', color: '#9ad9ff', ink: '#102d4b', dark: '#102a42',
    title: 'Le taxi quitte la route',
    text: 'Un taxi se pose au-dessus de la gare. Une voyageuse dépose son sac derrière son siège et regarde les rues s’éloigner. Dans ce scénario, quelques lignes aériennes relient des quartiers séparés par un fleuve.',
    photo: '05-2046', caption: 'Un vrai drone à passagers EHang 216-S, exposé au Bourget en 2025.',
    bridge: 'Des appareils électriques à décollage vertical existent déjà. Leur usage à grande échelle soulève des questions de bruit, de sécurité et de gestion de l’espace aérien.',
    source: [['EHang · Appareil EH216-S','https://www.ehang.com/ehang216s/airworthiness/']]
  },
  {
    year: 2036, theme: 'Interfaces cérébrales', color: '#c4a3ff', ink: '#25114b', dark: '#291747',
    title: 'Une puce au fond de la tête',
    text: 'Deux personnes enregistrent chacune un mot qu’elles essaient de prononcer. À l’autre bout de la ville, un écran affiche le message reçu. Dans cette fiction, le musée expose un premier terminal de communication entre cerveaux.',
    photo: '01-2046', caption: 'Maquette historique d’interface cérébrale BrainGate.',
    bridge: 'Des interfaces expérimentales ont traduit l’activité cérébrale liée à une tentative de parole en mots à l’écran.',
    source: [['NIH · Décodage de la parole','https://www.nih.gov/news-events/nih-research-matters/brain-decoder-turns-persons-brain-activity-into-words']]
  },
  {
    year: 2040, theme: 'Santé et vivant', color: '#ffadca', ink: '#4d102a', dark: '#401429',
    title: 'Une consultation en 2040',
    text: 'À l’accueil, une affiche fictive annonce un vaccin préventif contre le VIH. Une chercheuse suit la réponse de certains cancers après deux semaines de traitement. Ailleurs, un bilan estime des risques de santé à partir de plusieurs données. Une vitrine pose une question sur les génomes de synthèse : qui déciderait de leurs usages ?',
    photo: '02-2046', caption: 'Micrographie réelle d’un lymphocyte au contact du VIH.',
    bridge: 'Des essais explorent des vaccins expérimentaux contre le VIH. En cancérologie, certaines thérapies ciblent déjà des caractéristiques précises de la tumeur.',
    source: [['ClinicalTrials.gov · Essai vaccinal','https://clinicaltrials.gov/study/NCT05217641'],['NCI · Traitements ciblés','https://www.cancer.gov/about-cancer/treatment/types/targeted-therapies']]
  },
  {
    year: 2043, theme: 'Mémoire', color: '#e8b779', ink: '#422a13', dark: '#352113',
    title: 'Une vitrine au musée de l’ancien temps',
    text: 'Une clé de voiture, une carte routière dépliée, un téléphone rayé. Une autre vitrine rassemble des témoignages de civils touchés par les armes chimiques. Le musée préserve leur mémoire à côté des objets du quotidien.',
    photo: 'vitrine', caption: 'La vitrine des objets ordinaires. Illustration de fiction générée pour le site.',
    bridge: 'La Convention sur les armes chimiques organise leur interdiction. Le travail de mémoire documente leurs effets sur les personnes et les communautés.',
    source: [['OIAC · Convention sur les armes chimiques','https://www.opcw.org/chemical-weapons-convention']]
  },
  {
    year: 2046, theme: 'Exploration lunaire', color: '#becbfd', ink: '#161d46', dark: '#171e40',
    title: 'Un matin sur la Lune',
    text: 'On prend son petit déjeuner devant un hublot. Après une nuit dans l’habitat, il faut vérifier les réserves d’eau et la production d’énergie avant de sortir. Dehors, les voisins roulent vers un autre module.',
    photo: '03-2046', caption: 'Vue d’artiste du camp de base Artemis, NASA.',
    bridge: 'Le programme Artemis prépare le retour d’équipages à la surface de la Lune et étudie les moyens d’y mener des missions prolongées.',
    source: [['NASA · Programme Artemis','https://www.nasa.gov/humans-in-space/artemis/']]
  }
];
const credits = [
  ['iPhone','Josh Hallett','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:IPhone_(773191389).jpg','https://creativecommons.org/licenses/by-sa/2.0/'],
  ['LIGO Hanford','NOIRLab/LIGO/NSF/AURA/T. Matsopoulos','CC BY 4.0','https://commons.wikimedia.org/wiki/File:LIGO_at_Hanford,_Washington_(LIGO_Pano_02-CC).jpg','https://creativecommons.org/licenses/by/4.0/'],
  ['Serveurs du CSIRO','CSIRO','CC BY 3.0','https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_2042_A_row_of_computer_servers_in_a_server_rack.jpg','https://creativecommons.org/licenses/by/3.0/'],
  ['M87*','EHT Collaboration','CC BY 4.0','https://www.eso.org/public/images/eso1907a/','https://creativecommons.org/licenses/by/4.0/'],
  ['Solaire flottant','Wzhkevin','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Solar_panels_floating_on_the_surface_of_Bedok_Reservoir.jpg','https://creativecommons.org/licenses/by-sa/4.0/'],
  ['Serveurs au NERSC','Derrick Coetzee','CC0','https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg','https://creativecommons.org/publicdomain/zero/1.0/'],
  ['Cellules CAR-T','National Cancer Institute','Domaine public aux États-Unis','https://commons.wikimedia.org/wiki/File:CAR_T-Cell_Therapy.jpg'],
  ['Voiture Waymo','9yz','CC BY 4.0','https://commons.wikimedia.org/wiki/File:Waymo_Jaguar_I-Pace_-_Front_Quarter_View_01.jpg','https://creativecommons.org/licenses/by/4.0/'],
  ['EHang 216-S','Artvill','CC BY 4.0','https://commons.wikimedia.org/wiki/File:EHang_216-S_au_Salon_du_Bourget_2025.jpg','https://creativecommons.org/licenses/by/4.0/'],
  ['Interface BrainGate','PaulWicks','Domaine public (déclaration de l’auteur)','https://commons.wikimedia.org/wiki/File:BrainGate.jpg'],
  ['Micrographie du VIH','NIAID / NIH','Domaine public aux États-Unis','https://commons.wikimedia.org/wiki/File:HIV_H9_T-cell_II.jpg'],
  ['Camp de base Artemis','NASA','Domaine public aux États-Unis','https://commons.wikimedia.org/wiki/File:Artemis_Base_Camp.png']
];
