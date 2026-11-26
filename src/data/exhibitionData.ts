export type ExhibitionScreen = 'exhibition' | 'castle3d' | 'timeline' | 'artifacts' | 'archive';

export type ArtifactCategory = 'All' | 'Prehistory' | 'Al-Andalus' | 'Medieval' | 'Ethnography';

export interface HistoricalMilestone {
  year: string;
  title: string;
  detail: string;
}

export interface EraChapter {
  id: string;
  roman: string;
  yearLabel: string;
  numericYear: number;
  eraKicker: string;
  title: string;
  subtitle: string;
  elevation: string;
  coordinates: string;
  image: string;
  imageCaption: string;
  lead: string;
  narrative: string[];
  architecturalNote: string;
  milestones: HistoricalMilestone[];
  audioDurationSeconds: number;
  audioTitle: string;
  transcript: {
    es: string[];
    en: string[];
  };
}

export interface ArtifactSpecimen {
  id: string;
  accessionNumber: string;
  title: string;
  eraId: string;
  category: Exclude<ArtifactCategory, 'All'>;
  periodLabel: string;
  yearLabel: string;
  material: string;
  dimensions: string;
  provenance: string;
  image: string;
  caption: string;
  description: {
    en: string;
    es: string;
  };
}

export interface ArchivalChronicle {
  id: string;
  volume: string;
  title: string;
  author: string;
  readingTime: string;
  dateLabel: string;
  excerpt: string;
  paragraphs: string[];
  pullQuote: string;
  footnote: string;
  image: string;
  figureCaption: string;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/zuheros_cliff_castle_1795713497654.jpg',
  alt: 'Twilight view of the whitewashed village of Zuheros and its Moorish fortress perched atop Subbetica limestone cliffs in Cordoba, Spain',
  caption: 'Fig. 0 — Zuheros citadel rising 656 meters above the Subbética valley at dusk.',
};

export const ERAS: EraChapter[] = [
  {
    id: 'prehistory',
    roman: 'I',
    yearLabel: '4500 A.C.',
    numericYear: -4500,
    eraKicker: 'Chapter I · Neolithic Sanctuary',
    title: 'Cueva de los Murciélagos',
    subtitle: 'Karstic Chambers & Schematic Ochre Art',
    elevation: '976 m',
    coordinates: '37°32′28″N · 4°18′29″W',
    image: '/src/assets/images/cueva_murcielagos_1795713497389.jpg',
    imageCaption: 'Fig. 1 — Illuminated Neolithic ochre schematic figures inside the Cueva de los Murciélagos limestone gallery.',
    lead: 'High above the Bailón River gorge, deep karstic fissures sheltered the earliest pastoral communities of Upper Andalusia nearly six millennia ago.',
    narrative: [
      'Discovered in the limestone massif overlooking Zuheros, the Cueva de los Murciélagos preserves one of the Iberian Peninsula’s purest Neolithic stratigraphic sequences. Beneath dramatic stalactite vaults, early farmers left mineral ochre depictions of ibexes, solar emblems, and human silhouettes.',
      'Excavations within the Sala de las Formaciones revealed carbonized cereal grains, polished greenstone axes, and incised ceramic vessels—proving that the Subbética heights served simultaneously as refuge, ritual sanctuary, and seasonal observatory.',
    ],
    architecturalNote: 'Natural Jurassic limestone chambers shaped by subterranean dissolution along vertical tectonic faults.',
    milestones: [
      { year: '35,000 A.C.', title: 'Middle Paleolithic Occupation', detail: 'Flint flakes and Mousterian hearths trace early Neanderthal shelter near the cave mouth.' },
      { year: '4500 A.C.', title: 'Neolithic Schematic Paintings', detail: 'Red iron-oxide pigments applied to calcite walls depict hunting scenes and pastoral herds.' },
      { year: '3200 A.C.', title: 'Chalcolithic Funerary Strata', detail: 'Copper awls and braided esparto cordage deposited within upper gallery niches.' },
    ],
    audioDurationSeconds: 148,
    audioTitle: 'Echoes Beneath the Limestone Vault',
    transcript: {
      es: [
        'A novecientos setenta y seis metros sobre el nivel del mar, la Cueva de los Murciélagos guarda el latido más antiguo de Zuheros.',
        'La luz rasante revela trazos de ocre rojo sobre la caliza jurásica: cabras monteses y figuras esquemáticas pintadas hace más de seis mil años.',
        'Aquí, en la quietud mineral de la sierra, el hombre neolítico transformó la roca en memoria sagrada antes de alzar las primeras murallas.',
      ],
      en: [
        'At nine hundred and seventy-six meters above sea level, the Cave of the Bats safeguards the oldest pulse of Zuheros.',
        'Raking gallery light reveals strokes of red ochre across Jurassic limestone: wild ibexes and schematic figures painted over six millennia ago.',
        'Here, within the mineral stillness of the sierra, Neolithic communities turned raw stone into sacred memory long before the first battlements rose.',
      ],
    },
  },
  {
    id: 'caliphate',
    roman: 'II',
    yearLabel: '850 D.C.',
    numericYear: 850,
    eraKicker: 'Chapter II · Al-Andalus Frontier',
    title: 'Sujayr — Caliphate Outpost',
    subtitle: 'Dry-Stone Bastions & Watchtowers of Córdoba',
    elevation: '656 m',
    coordinates: '37°32′36″N · 4°18′56″W',
    image: '/src/assets/images/andalus_watchtower_1795713498456.jpg',
    imageCaption: 'Fig. 2 — Caliphate masonry tower and pointed limestone arch surveying the misty olive terraces of the Subbética.',
    lead: 'Named Sujayr—"the little crag"—by Umayyad chroniclers, the fortified spur commanded the mountain corridor between Córdoba and Granada.',
    narrative: [
      'During the ninth century, the Banu Himsi established an elevated hisn anchored directly into the fractured limestone cliff. Its dry-stone ramparts and rainwater cisterns allowed a small garrison to monitor movement across the Guadalquivir depression.',
      'Below the keep, terraced slopes were systematically planted with olive groves irrigated by gravity-fed acequias, laying the agricultural foundation that still defines the landscape around Zuheros.',
    ],
    architecturalNote: 'Ashlar limestone foundations keyed directly into vertical bedrock with lime-sand mortar and defensive embrasures.',
    milestones: [
      { year: '850 D.C.', title: 'Foundation of Hisn Sujayr', detail: 'Early Emirate fortress built by Banu Himsi stewards atop the sheer limestone spur.' },
      { year: '929 D.C.', title: 'Caliphate Beacon Network', detail: 'Tower integrated into Córdoba’s optical signaling chain across the southern sierra.' },
      { year: '1086 D.C.', title: 'Almoravid Curtain Reinforcement', detail: 'Outer barbican wall extended along the western escarpment to guard mountain passes.' },
    ],
    audioDurationSeconds: 164,
    audioTitle: 'Sentinel of the Little Crag',
    transcript: {
      es: [
        'Los cronistas omeyas la llamaron Sujayr: la pequeña peña suspendida sobre el mar de olivos.',
        'Desde sus adarves de sillería caliza, las atalayas vigilaban el camino natural entre la capital califal y las sierras orientales.',
        'Cada piedra engarzada en la roca madre habla de una frontera donde la arquitectura militar aprendió a fundirse con el abismo.',
      ],
      en: [
        'Umayyad chroniclers named it Sujayr: the little crag suspended above a sea of olive groves.',
        'From its limestone ramparts, watchtowers guarded the natural corridor linking the Caliphate capital with the eastern mountain passes.',
        'Every dressed stone keyed into the bedrock speaks of a frontier where military architecture learned to merge with the precipice.',
      ],
    },
  },
  {
    id: 'reconquista',
    roman: 'III',
    yearLabel: '1240 D.C.',
    numericYear: 1240,
    eraKicker: 'Chapter III · Medieval Señorío',
    title: 'El Castillo & La Reconquista',
    subtitle: 'La Llave del Tiempo & the Castilian Keep',
    elevation: '662 m',
    coordinates: '37°32′37″N · 4°18′58″W',
    image: '/src/assets/images/medieval_key_artifact_1795713499377.jpg',
    imageCaption: 'Fig. 3 — Forged wrought-iron fortress key and bronze oil lamp preserved from the thirteenth-century castellan quarters.',
    lead: 'When Ferdinand III’s forces entered the Subbética in 1240, the iron key to the fortress gates symbolized the transfer of a strategic frontier.',
    narrative: [
      'Following the Castilian conquest, Zuheros passed to the noble house of Fernández de Córdoba. Over the Moorish foundations, master masons erected the square Torre del Homenaje and reshaped the inner courtyard into a fortified seigneurial residence.',
      'Throughout the fourteenth and fifteenth centuries, the fortress stood on the contested Banda Morisca—the borderland facing the Nasrid Emirate of Granada—earning its reputation as an impregnable eagle’s nest.',
    ],
    architecturalNote: 'Castilian keep tower rising 18 meters with spiral stone staircase, arrow slits, and vaulted cistern chamber.',
    milestones: [
      { year: '1240 D.C.', title: 'Capitulation to Ferdinand III', detail: 'Fortress peacefully yields under Castilian crown protection during the Córdoba campaign.' },
      { year: '1298 D.C.', title: 'Señorío of Zuheros', detail: 'Charter granted to Alfonso Fernández de Córdoba, initiating keep reconstruction.' },
      { year: '1482 D.C.', title: 'Frontier Garrison Mobilization', detail: 'Battlements reinforced as staging watchpoint during the final Granada war.' },
    ],
    audioDurationSeconds: 152,
    audioTitle: 'The Iron Key of the Keep',
    transcript: {
      es: [
        'En 1240, el hierro forjado de una llave selló el paso de la fortaleza califal al reino de Castilla.',
        'Sobre los cimientos islámicos se alzó la Torre del Homenaje, centinela silencioso de la Banda Morisca frente al reino nazarí.',
        'Hoy esa llave simbólica abre no una puerta de madera, sino la memoria estratificada de ocho siglos de piedra.',
      ],
      en: [
        'In 1240, the forged iron of a single key sealed the passage of the Caliphate stronghold to the Crown of Castile.',
        'Above Islamic foundations rose the Torre del Homenaje, silent sentinel of the Banda Morisca facing the Nasrid border.',
        'Today that symbolic key unlocks not a timber gate, but eight centuries of stratified memory carved into living stone.',
      ],
    },
  },
  {
    id: 'villa-blanca',
    roman: 'IV',
    yearLabel: '1580 D.C.',
    numericYear: 1580,
    eraKicker: 'Chapter IV · Living Heritage',
    title: 'Villa Blanca & La Subbética',
    subtitle: 'Whitewashed Alleys & Stone Olive Mills',
    elevation: '656 m',
    coordinates: '37°32′34″N · 4°18′53″W',
    image: '/src/assets/images/olive_mill_courtyard_1795713498377.jpg',
    imageCaption: 'Fig. 4 — Traditional granite millstones and hand-thrown terracotta amphorae inside a historic Subbética almazara.',
    lead: 'As border hostilities faded in the sixteenth century, Zuheros turned outward from siege warfare toward lime-washed craft and mountain olive oil.',
    narrative: [
      'Steep, winding alleys were dressed in gleaming whitewash to deflect the Andalusian summer sun, creating a labyrinth of terraced roofs descending directly from the castle precipice.',
      'Stone-wheeled almazaras pressed cold-extracted olive oil stored in monumental terracotta tinajas—sustaining a mountain culture recognized today among the historic villages of Spain.',
    ],
    architecturalNote: 'Lime-plastered masonry dwellings stepped along natural rock contours with curved Arabic roof tiles and wrought-iron balconies.',
    milestones: [
      { year: '1580 D.C.', title: 'Renaissance Palace Overlay', detail: 'Marquises of Algarinejo adapt inner castle courtyard with arched stone loggias.' },
      { year: '1740 D.C.', title: 'Expansion of Stone Almazaras', detail: 'Conical granite millstones multiply along the lower hillside to press mountain harvests.' },
      { year: '2003 D.C.', title: 'Historic-Artistic Ensemble', detail: 'Zuheros designated Bien de Interés Cultural within the Sierras Subbéticas Natural Park.' },
    ],
    audioDurationSeconds: 138,
    audioTitle: 'Lime, Granite, and Liquid Gold',
    transcript: {
      es: [
        'Cuando callaron las armas de frontera, la cal blanca cubrió las fachadas y el olivar reclamó las laderas de Zuheros.',
        'En la penumbra fresca de las almazaras, las piedras de granito molían lentamente el fruto centenario de la Subbética.',
        'Entre tinajas de barro y callejones encalados, el tiempo dejó de medirse en asedios para contarse en cosechas.',
      ],
      en: [
        'When frontier weapons fell silent, white lime clothed the facades and olive groves reclaimed the slopes of Zuheros.',
        'Inside the cool half-light of the almazaras, granite millstones slowly pressed the centenary fruit of the Subbética.',
        'Among terracotta amphorae and lime-washed alleys, time ceased to be measured in sieges and began to be counted in harvests.',
      ],
    },
  },
];

export const ARTIFACTS: ArtifactSpecimen[] = [
  {
    id: 'spec-key',
    accessionNumber: 'ACC. ZUH-001',
    title: 'Llave de la Puerta del Homenaje',
    eraId: 'reconquista',
    category: 'Medieval',
    periodLabel: 'Castilian Keep',
    yearLabel: 'c. 1245 D.C.',
    material: 'Hand-forged wrought iron with incised bit',
    dimensions: '24.6 × 7.8 × 2.1 cm',
    provenance: 'Recovered during 1978 masonry conservation at the eastern gatehouse of Zuheros Castle.',
    image: '/src/assets/images/medieval_key_artifact_1795713499377.jpg',
    caption: 'Fig. 3A — Forged iron gate key and accompanying bronze oil lamp on slate plinth.',
    description: {
      en: 'An ornate thirteenth-century warded iron key featuring a trefoil bow and twisted shaft, attributed to the inner keep portal installed shortly after the Castilian succession.',
      es: 'Llave medieval de hierro forjado del siglo XIII con anillo lobulado y fuste torsado, vinculada al portal interior de la Torre del Homenaje tras la conquista castellana.',
    },
  },
  {
    id: 'spec-ochre',
    accessionNumber: 'ACC. ZUH-004',
    title: 'Panel de Cabras Esquemáticas',
    eraId: 'prehistory',
    category: 'Prehistory',
    periodLabel: 'Middle Neolithic',
    yearLabel: 'c. 4500 A.C.',
    material: 'Hematite red ochre pigment on Jurassic calcite',
    dimensions: '112.0 × 68.0 cm (wall panel)',
    provenance: 'Upper eastern gallery, Cueva de los Murciélagos, Zuheros.',
    image: '/src/assets/images/cueva_murcielagos_1795713497389.jpg',
    caption: 'Fig. 1A — Mineral ochre schematic rock-art composition preserved in natural calcite.',
    description: {
      en: 'Ritual rock-art frieze painted with pulverized iron oxide bound in animal fat, depicting stylized mountain caprids and anthropomorphic figures aligned toward the solstice gallery.',
      es: 'Friso rupestre ritual pintado con óxido de hierro pulverizado, representando cabras monteses estilizadas y figuras antropomorfas en la galería superior.',
    },
  },
  {
    id: 'spec-arch',
    accessionNumber: 'ACC. ZUH-007',
    title: 'Arco de Entrada de Hisn Sujayr',
    eraId: 'caliphate',
    category: 'Al-Andalus',
    periodLabel: 'Umayyad Caliphate',
    yearLabel: 'c. 935 D.C.',
    material: 'Dressed Subbética grey limestone with lime mortar',
    dimensions: '380.0 × 215.0 cm (in situ)',
    provenance: 'Northern curtain wall overlooking the Bailón river valley.',
    image: '/src/assets/images/andalus_watchtower_1795713498456.jpg',
    caption: 'Fig. 2A — Caliphate voussoir arch framing the terraced olive valley.',
    description: {
      en: 'Pointed stone portal constructed with alternating header-and-stretcher ashlar blocks, engineered to resist lateral shear along the cliff face.',
      es: 'Arco apuntado construido en sillería de caliza local a soga y tizón, diseñado para absorber los empujes del escarpado peñón.',
    },
  },
  {
    id: 'spec-millstone',
    accessionNumber: 'ACC. ZUH-012',
    title: 'Rulo de Granito de Almazara',
    eraId: 'villa-blanca',
    category: 'Ethnography',
    periodLabel: 'Early Modern Sierra',
    yearLabel: 'c. 1740 D.C.',
    material: 'Chiselled Andalusian granite & holm-oak axle',
    dimensions: '138.0 × 44.0 cm (diameter × width)',
    provenance: 'Old municipal oil mill on Calle Mirador, Zuheros.',
    image: '/src/assets/images/olive_mill_courtyard_1795713498377.jpg',
    caption: 'Fig. 4A — Paired conical granite millstones inside the historic press chamber.',
    description: {
      en: 'Monumental twin crushing stones carved with radial drainage grooves to mill Picuda and Hojiblanca olives at low temperature without crushing the bitter kernel.',
      es: 'Pareja de muelas cónicas de granito talladas con estrías radiales para molturar aceituna Picuda en frío sin fracturar el hueso.',
    },
  },
  {
    id: 'spec-lamp',
    accessionNumber: 'ACC. ZUH-015',
    title: 'Candil de Bronce Andalusí',
    eraId: 'caliphate',
    category: 'Al-Andalus',
    periodLabel: 'Taifa / Almoravid',
    yearLabel: 'c. 1090 D.C.',
    material: 'Cast bronze with verdigris oxide patina',
    dimensions: '14.2 × 7.5 × 6.4 cm',
    provenance: 'Cistern fill layer, west courtyard of Zuheros Fortress.',
    image: '/src/assets/images/medieval_key_artifact_1795713499377.jpg',
    caption: 'Fig. 3B — Spouted cast-bronze oil lamp fueled by local mountain olive oil.',
    description: {
      en: 'Elongated reservoir oil lamp with looped thumb handle and raised collar, burning refined Subbética olive oil inside guardrooms during winter nights.',
      es: 'Candil de piquera en bronce fundido con asa anular y gollete elevado, alimentado con aceite de oliva de la sierra durante las guardias nocturnas.',
    },
  },
  {
    id: 'spec-tinaja',
    accessionNumber: 'ACC. ZUH-019',
    title: 'Tinaja Olearia de Barro Cocido',
    eraId: 'villa-blanca',
    category: 'Ethnography',
    periodLabel: '18th Century Craft',
    yearLabel: 'c. 1785 D.C.',
    material: 'Kiln-fired Subbética terracotta clay',
    dimensions: '146.0 × 94.0 cm',
    provenance: 'Bodega de los Cañones, lower quarter of Zuheros.',
    image: '/src/assets/images/olive_mill_courtyard_1795713498377.jpg',
    caption: 'Fig. 4B — Large-capacity terracotta amphorae arranged along damp cellar masonry.',
    description: {
      en: 'Hand-coiled terracotta storage vessel sealed internally with natural beeswax and resin to keep extra-virgin mountain oil cool throughout the summer months.',
      es: 'Tinaja de barro cocido levantada a urdido e impermeabilizada interiormente con cera virgen para conservar el aceite de montaña.',
    },
  },
  {
    id: 'spec-bastion',
    accessionNumber: 'ACC. ZUH-022',
    title: 'Perfil Estratégico del Peñón',
    eraId: 'reconquista',
    category: 'Medieval',
    periodLabel: 'Banda Morisca Frontier',
    yearLabel: 'c. 1340 D.C.',
    material: 'Limestone escarpment & lime-washed hamlet',
    dimensions: '656 m ASL summit profile',
    provenance: 'Eastern approach ridge overlooking Zuheros historic ensemble.',
    image: '/src/assets/images/zuheros_cliff_castle_1795713497654.jpg',
    caption: 'Fig. 0A — Cliffside silhouette demonstrating natural vertical defense along three flanks.',
    description: {
      en: 'Topographic elevation study showing how the village dwellings step down the sole navigable slope below the castle, leaving three sheer cliff faces unassailable.',
      es: 'Estudio topográfico del espolón rocoso donde el caserío escalona la única ladera accesible bajo el amparo del castillo.',
    },
  },
  {
    id: 'spec-stalactite',
    accessionNumber: 'ACC. ZUH-025',
    title: 'Horizonte Calizo Subterráneo',
    eraId: 'prehistory',
    category: 'Prehistory',
    periodLabel: 'Upper Pleistocene / Neolithic',
    yearLabel: 'c. 6000 A.C.',
    material: 'Travertine speleothems & carbonized hearth ash',
    dimensions: '410 m surveyed gallery depth',
    provenance: 'Sala de la Entrada, Cueva de los Murciélagos.',
    image: '/src/assets/images/cueva_murcielagos_1795713497389.jpg',
    caption: 'Fig. 1B — Mineral speleothem curtains framing prehistoric occupation levels.',
    description: {
      en: 'Carbonate flowstone formations preserving micro-charcoal laminae from Neolithic domestic fires, providing high-precision radiocarbon chronology for the Subbética.',
      es: 'Espeleotemas travertínicos que sellan láminas de carbón neolítico, permitiendo dataciones radiocarbónicas de alta precisión.',
    },
  },
];

export const ARCHIVE_CHRONICLES: ArchivalChronicle[] = [
  {
    id: 'chronicle-sujayr',
    volume: 'Dossier I · Toponymy & Fortification',
    title: 'From Sujayr to Zuheros: Anatomy of a Limestone Citadel',
    author: 'Dr. Elena Morales · Curatorial Archive of Córdoba',
    readingTime: '6 min read',
    dateLabel: 'Archival Essay · 2026 Edition',
    excerpt: 'How a single Jurassic limestone outcrop dictated nine centuries of military engineering, optical beacon networks, and residential geometry.',
    pullQuote: 'In Zuheros, the mountain is never a backdrop; the cliff itself is the primary wall of the fortress.',
    paragraphs: [
      'Approaching Zuheros from the fertile plains of Baena, the eye encounters an abrupt geological rupture: pale Jurassic limestone thrusts nearly vertically out of terraced olive hillsides. Where other Andalusian castles required artificial moats and earthworks, the builders of Sujayr needed only to crown an existing natural bastion.',
      'Archaeological surveys of the lower curtain masonry confirm that ninth-century Umayyad engineers wedged hand-dressed limestone courses directly into natural bedding planes. Rather than fighting the irregular slope, the castle plan fractures into stepped terraces connected by steep stone stairs and subterranean water cisterns.',
      'When Castilian forces assumed command in 1240, they respected the same topographical logic. The towering Torre del Homenaje rises from the highest crest of rock, functioning simultaneously as keep, watchtower, and visual anchor for the whitewashed village cascading down its eastern shoulder.',
    ],
    footnote: 'Primary sources: Ibn Hayyan, Al-Muqtabis V; Municipal Cartulary of Zuheros (1298–1582); Archaeological Survey of the Sierras Subbéticas.',
    image: '/src/assets/images/andalus_watchtower_1795713498456.jpg',
    figureCaption: 'Fig. 5 — Caliphate masonry wall keyed directly into the western limestone escarpment.',
  },
  {
    id: 'chronicle-olive',
    volume: 'Dossier II · Agrarian Heritage',
    title: 'Mountain Oil & Granite: The Forgotten Almazaras of 656m',
    author: 'Mateo Jiménez · Ethnographic Monograph',
    readingTime: '5 min read',
    dateLabel: 'Field Monograph · Subbética',
    excerpt: 'Tracing the transition from frontier garrison to mountain olive craftsmanship through preserved stone presses and terracotta vaults.',
    pullQuote: 'Between terracotta amphorae and lime-washed alleys, time ceased to be measured in sieges and began to be counted in harvests.',
    paragraphs: [
      'High-altitude olive cultivation in the Sierras Subbéticas demands patience. On steep limestone terraces perched between 600 and 850 meters, ancient Picuda and Carrasqueña trees endure winter frosts and thin stony soil, yielding fruit of singular aromatic intensity.',
      'Historical municipal records from the sixteenth through nineteenth centuries document the proliferation of family-run almazaras carved into the lower rock chambers beneath the castle. Massive cylindrical granite stones, turned first by mule power and later by water-driven gears, crushed the autumn harvest into golden paste.',
      'Pressed through woven esparto mats and decanted by gravity into beeswax-lined clay tinajas, this mountain oil illuminated bronze lamps in the castle and nourished generations of highland families.',
    ],
    footnote: 'Ethnographic documentation: Museo de Costumbres y Artes Populares de Zuheros; Inventory of Traditional Hydraulic & Animal Mills (Córdoba Provincial Archive).',
    image: '/src/assets/images/olive_mill_courtyard_1795713498377.jpg',
    figureCaption: 'Fig. 6 — Interior of an 18th-century stone almazara preserving twin granite rollers and terracotta vessels.',
  },
];
