export type AppMode = 'documentary' | 'castle3d' | 'exploration' | 'context';

export type ExplorationTab = 'village' | 'timeline' | 'heritage';

export type SubtitleLang = 'es' | 'en' | 'fr' | 'off';

export type DocumentaryMotion =
  | 'push-in'
  | 'pull-back'
  | 'pan-right'
  | 'pan-left'
  | 'drift-diagonal'
  | 'tilt-up'
  | 'rack-focus';

export type DocumentaryShotType =
  | 'aerial-reveal'
  | 'wide'
  | 'medium'
  | 'close-up'
  | 'detail'
  | '3d-guided'
  | 'reconstruction';

export interface SubtitleCue {
  startSec: number; // Global timestamp in MASTER_AUDIO_URL
  endSec: number;
  text: string;
  en: string;
  fr: string;
  guidedHotspotId?: 'barbican' | 'watchtower' | 'keep' | 'courtyard';
}

export interface DocumentaryScene {
  id: string;
  startSec: number; // Global timestamp in MASTER_AUDIO_URL
  endSec: number;
  image: string;
  locationTag: string;
  caption: string;
  shotType: DocumentaryShotType;
  motion: DocumentaryMotion;
  visualMode?: 'photo' | '3d';
  guidedHotspotId?: 'barbican' | 'watchtower' | 'keep' | 'courtyard';
  isReconstruction?: boolean;
  badgeLabel?: string;
}

export interface DocumentaryChapter {
  id: string;
  number: string;
  roman: string;
  title: string;
  subtitle: string;
  audioStartSec: number;
  audioEndSec: number;
  durationSec: number;
  keyFragmentName: string;
  keyFragmentDescription: string;
  narrationText: string;
  subtitles: SubtitleCue[];
  scenes: DocumentaryScene[];
  has3DCastle?: boolean;
  optionalEnglishSummary: string;
}

export const MASTER_AUDIO_URL =
  '/assets/aistudio/ElevenLabs_2026-11-26T18_46_18_Nico_-_History___Documentary_pvc_s50_sim75_v4_e8c6e5ec.mp3';

export const MASTER_AUDIO_DURATION = 233.091;

export const OPENING_HERO_IMAGE = '/images/zuheros/zuheros-panoramio-wide.jpg';

export const DOCUMENTARY_CHAPTERS: DocumentaryChapter[] = [
  {
    id: 'chapter-01',
    number: '01',
    roman: 'I',
    title: 'EL DESCUBRIMIENTO DE ZUHEROS',
    subtitle: 'Sierras Subbéticas · Provincia de Córdoba',
    audioStartSec: 0,
    audioEndSec: 32.514,
    durationSec: 32.514,
    keyFragmentName: 'Fragmento I · La Sierra y la Luz',
    keyFragmentDescription:
      'Anillo superior de la llave, ligado al enclave montañoso de las Sierras Subbéticas.',
    narrationText:
      'En la provincia de Córdoba, entre las montañas de las Sierras Subbéticas, se encuentra Zuheros, un pequeño municipio que conserva una de las imágenes más representativas de los pueblos tradicionales andaluces. Sus casas blancas, sus calles estrechas y su ubicación sobre un paisaje montañoso crean una imagen que llama la atención desde el primer momento. Sin embargo, detrás de su belleza hay algo mucho más importante: una historia que todavía puede descubrirse recorriendo sus calles.',
    subtitles: [
      {
        startSec: 0.0,
        endSec: 1.554,
        text: 'Introducción',
        en: 'Introduction',
        fr: 'Introduction',
      },
      {
        startSec: 1.554,
        endSec: 14.036,
        text: 'En la provincia de Córdoba, entre las montañas de las Sierras Subbéticas, se encuentra Zuheros, un pequeño municipio que conserva una de las imágenes más representativas de los pueblos tradicionales andaluces.',
        en: 'In the province of Córdoba, among the mountains of the Sierras Subbéticas, lies Zuheros, a small municipality that preserves one of the most representative images of traditional Andalusian villages.',
        fr: 'Dans la province de Cordoue, entre les montagnes des Sierras Subbéticas, se trouve Zuheros, une petite commune qui conserve l’une des images les plus représentatives des villages traditionnels andalous.',
      },
      {
        startSec: 14.036,
        endSec: 23.362,
        text: 'Sus casas blancas, sus calles estrechas y su ubicación sobre un paisaje montañoso crean una imagen que llama la atención desde el primer momento.',
        en: 'Its whitewashed houses, narrow streets, and setting on a mountainous landscape create an image that captures attention from the very first moment.',
        fr: 'Ses maisons blanches, ses rues étroites et son emplacement sur un paysage montagneux créent une image qui attire l’attention dès le premier instant.',
      },
      {
        startSec: 23.362,
        endSec: 32.514,
        text: 'Sin embargo, detrás de su belleza hay algo mucho más importante: una historia que todavía puede descubrirse recorriendo sus calles.',
        en: 'Yet behind its beauty lies something far more important: a history that can still be discovered by walking through its streets.',
        fr: 'Cependant, derrière sa beauté se cache quelque chose de bien plus important : une histoire qui peut encore se découvrir en parcourant ses rues.',
      },
    ],
    scenes: [
      {
        id: 'c1-s1',
        startSec: 0.0,
        endSec: 7.366,
        image: '/images/zuheros/zuheros-limestone-paisajes.jpg',
        locationTag: 'Sierras Subbéticas · Provincia de Córdoba',
        caption: 'Relieve calizo de las Sierras Subbéticas al norte de Zuheros.',
        shotType: 'aerial-reveal',
        motion: 'pull-back',
      },
      {
        id: 'c1-s2',
        startSec: 7.366,
        endSec: 14.036,
        image: '/images/zuheros/zuheros-panoramio-wide.jpg',
        locationTag: 'Panorámica de Zuheros · 656 m',
        caption:
          'El caserío blanco asentado entre escarpes calizos y horizontes de olivar.',
        shotType: 'aerial-reveal',
        motion: 'push-in',
      },
      {
        id: 'c1-s3',
        startSec: 14.036,
        endSec: 19.394,
        image: '/images/zuheros/zuheros-street-sierra.jpg',
        locationTag: 'Casco histórico · Casas blancas',
        caption: 'Fachadas encaladas al pie de los crestones de la sierra.',
        shotType: 'medium',
        motion: 'pan-right',
      },
      {
        id: 'c1-s4',
        startSec: 19.394,
        endSec: 23.362,
        image: '/images/zuheros/zuheros-fortified-vista.jpg',
        locationTag: 'Espolón montañoso de Zuheros',
        caption:
          'La silueta tradicional del pueblo suspendida sobre el paisaje subbético.',
        shotType: 'wide',
        motion: 'drift-diagonal',
      },
      {
        id: 'c1-s5',
        startSec: 23.362,
        endSec: 27.858,
        image: '/images/zuheros/zuheros-mirador-villa.jpg',
        locationTag: 'Mirador de la Villa',
        caption: 'Escalinatas de piedra y arcos abiertos al valle.',
        shotType: 'medium',
        motion: 'rack-focus',
      },
      {
        id: 'c1-s6',
        startSec: 27.858,
        endSec: 32.514,
        image: '/images/zuheros/zuheros-calle-pozo.jpg',
        locationTag: 'Calle Pozo · Casco Antiguo',
        caption: 'Una historia que todavía puede descubrirse recorriendo sus calles.',
        shotType: 'close-up',
        motion: 'push-in',
      },
    ],
    optionalEnglishSummary:
      'In the province of Córdoba, among the Sierras Subbéticas, Zuheros preserves one of the most representative images of traditional Andalusian villages—its whitewashed houses, narrow streets, and living history.',
  },
  {
    id: 'chapter-02',
    number: '02',
    roman: 'II',
    title: 'SUS ORÍGENES Y SU HISTORIA',
    subtitle: 'Castillo-Palacio de Zuheros · Siglos XII y XVI',
    audioStartSec: 32.514,
    audioEndSec: 79.043,
    durationSec: 46.529,
    keyFragmentName: 'Fragmento II · La Fortaleza',
    keyFragmentDescription:
      'Corona defensiva de la llave, símbolo del enclave estratégico entre Córdoba y Granada.',
    narrationText:
      'El desarrollo histórico de Zuheros está relacionado con el periodo de dominación musulmana. Su origen se vincula a una antigua fortaleza situada en una posición estratégica, desde la que se podía controlar el territorio y una importante vía de comunicación entre Córdoba y el Reino de Granada. Uno de los principales testimonios de este pasado es el Castillo-Palacio de Zuheros. Su estructura conserva elementos defensivos de origen árabe, entre ellos una torre del siglo XII. Posteriormente, durante el siglo XVI, el edificio experimentó transformaciones que dieron lugar a su carácter renacentista. De esta manera, el castillo refleja diferentes etapas históricas y los cambios que experimentó el municipio a lo largo del tiempo.',
    subtitles: [
      {
        startSec: 32.514,
        endSec: 34.442,
        text: 'Origen e historia',
        en: 'Origins and History',
        fr: 'Origines et histoire',
        guidedHotspotId: 'barbican',
      },
      {
        startSec: 34.442,
        endSec: 39.773,
        text: 'El desarrollo histórico de Zuheros está relacionado con el periodo de dominación musulmana.',
        en: 'The historical development of Zuheros is linked to the period of Muslim rule.',
        fr: 'Le développement historique de Zuheros est lié à la période de domination musulmane.',
        guidedHotspotId: 'barbican',
      },
      {
        startSec: 39.773,
        endSec: 51.791,
        text: 'Su origen se vincula a una antigua fortaleza situada en una posición estratégica, desde la que se podía controlar el territorio y una importante vía de comunicación entre Córdoba y el Reino de Granada.',
        en: 'Its origin is tied to an ancient fortress in a strategic position, from which the territory and an important route between Córdoba and the Kingdom of Granada could be controlled.',
        fr: 'Son origine est liée à une ancienne forteresse située en position stratégique, d’où l’on contrôlait le territoire et une voie majeure entre Cordoue et le Royaume de Grenade.',
        guidedHotspotId: 'watchtower',
      },
      {
        startSec: 51.791,
        endSec: 57.06,
        text: 'Uno de los principales testimonios de este pasado es el Castillo-Palacio de Zuheros.',
        en: 'One of the main testimonies of this past is the Castillo-Palacio of Zuheros.',
        fr: 'L’un des principaux témoignages de ce passé est le Castillo-Palacio de Zuheros.',
        guidedHotspotId: 'watchtower',
      },
      {
        startSec: 57.06,
        endSec: 63.383,
        text: 'Su estructura conserva elementos defensivos de origen árabe, entre ellos una torre del siglo XII.',
        en: 'Its structure preserves defensive elements of Arab origin, including a twelfth-century tower.',
        fr: 'Sa structure conserve des éléments défensifs d’origine arabe, dont une tour du XIIe siècle.',
        guidedHotspotId: 'keep',
      },
      {
        startSec: 63.383,
        endSec: 71.007,
        text: 'Posteriormente, durante el siglo XVI, el edificio experimentó transformaciones que dieron lugar a su carácter renacentista.',
        en: 'Later, during the sixteenth century, the building underwent transformations that gave it its Renaissance character.',
        fr: 'Par la suite, au XVIe siècle, l’édifice connut des transformations qui lui donnèrent son caractère Renaissance.',
        guidedHotspotId: 'courtyard',
      },
      {
        startSec: 71.007,
        endSec: 79.043,
        text: 'De esta manera, el castillo refleja diferentes etapas históricas y los cambios que experimentó el municipio a lo largo del tiempo.',
        en: 'In this way, the castle reflects different historical stages and the changes experienced by the municipality over time.',
        fr: 'Ainsi, le château reflète différentes étapes historiques et les transformations vécues par la commune au fil du temps.',
        guidedHotspotId: 'barbican',
      },
    ],
    scenes: [
      {
        id: 'c2-s1',
        startSec: 32.514,
        endSec: 39.773,
        image: '/images/zuheros/zuheros-castillo-penasco-2.jpg',
        locationTag: 'Periodo Musulmán · Peñasco calizo',
        caption: 'El emplazamiento original dominando los escarpes rocosos de la sierra.',
        shotType: 'wide',
        motion: 'tilt-up',
        guidedHotspotId: 'barbican',
      },
      {
        id: 'c2-s2',
        startSec: 39.773,
        endSec: 44.646,
        image: '/src/assets/images/recon_andalus_fortress_1795717847535.jpg',
        locationTag: 'Hisn Sujayr · Posición estratégica',
        caption:
          'Recreación visual de la fortaleza islámica sobre el peñón en las Sierras Subbéticas.',
        shotType: 'reconstruction',
        motion: 'push-in',
        isReconstruction: true,
        badgeLabel: 'Reconstrucción histórica ilustrativa · Época medieval',
        guidedHotspotId: 'watchtower',
      },
      {
        id: 'c2-s3',
        startSec: 44.646,
        endSec: 51.791,
        image: '/images/zuheros/zuheros-olive-groves-viaduct.jpg',
        locationTag: 'Corredor Córdoba – Reino de Granada',
        caption:
          'Dominio visual sobre la ruta histórica entre Córdoba y el Reino de Granada.',
        shotType: 'aerial-reveal',
        motion: 'pan-right',
        guidedHotspotId: 'watchtower',
      },
      {
        id: 'c2-s4',
        startSec: 51.791,
        endSec: 57.06,
        image: '/images/zuheros/zuheros-castillo-vista-general.jpg',
        locationTag: 'Castillo-Palacio de Zuheros',
        caption: 'El Castillo-Palacio alza su perfil sobre la roca en la Plaza de la Paz.',
        shotType: 'wide',
        motion: 'push-in',
        guidedHotspotId: 'watchtower',
      },
      {
        id: 'c2-s5',
        startSec: 57.06,
        endSec: 63.383,
        image: '/images/zuheros/zuheros-castillo-03.jpg',
        locationTag: 'Torre del siglo XII · Modelo 3D',
        caption:
          'Elementos defensivos de origen árabe y torre medieval del siglo XII.',
        shotType: '3d-guided',
        motion: 'push-in',
        visualMode: '3d',
        guidedHotspotId: 'keep',
      },
      {
        id: 'c2-s6',
        startSec: 63.383,
        endSec: 67.2,
        image: '/images/zuheros/zuheros-castillo-05.jpg',
        locationTag: 'Reformas del siglo XVI · Modelo 3D',
        caption:
          'Transición arquitectónica hacia el carácter residencial renacentista.',
        shotType: '3d-guided',
        motion: 'drift-diagonal',
        visualMode: '3d',
        guidedHotspotId: 'courtyard',
      },
      {
        id: 'c2-s7',
        startSec: 67.2,
        endSec: 71.007,
        image: '/src/assets/images/recon_renaissance_palace_1795717847376.jpg',
        locationTag: 'Palacio Renacentista · Siglo XVI',
        caption:
          'Recreación del carácter renacentista incorporado durante el siglo XVI.',
        shotType: 'reconstruction',
        motion: 'pan-left',
        isReconstruction: true,
        badgeLabel: 'Reconstrucción histórica ilustrativa · Siglo XVI',
        guidedHotspotId: 'courtyard',
      },
      {
        id: 'c2-s8',
        startSec: 71.007,
        endSec: 75.0,
        image: '/images/zuheros/zuheros-castillo-detalle.jpg',
        locationTag: 'Cantería renacentista sobre la peña',
        caption:
          'Encuentro entre los sillares palaciegos del siglo XVI y la roca natural.',
        shotType: 'detail',
        motion: 'rack-focus',
        guidedHotspotId: 'barbican',
      },
      {
        id: 'c2-s9',
        startSec: 75.0,
        endSec: 79.043,
        image: '/images/zuheros/zuheros-castillo-01.jpg',
        locationTag: 'Memoria en piedra · Siglos XII–XVI',
        caption:
          'El castillo refleja diferentes etapas históricas y la evolución del municipio.',
        shotType: 'wide',
        motion: 'pull-back',
        guidedHotspotId: 'barbican',
      },
    ],
    has3DCastle: true,
    optionalEnglishSummary:
      'Zuheros originated around a strategic fortress during Muslim rule controlling the route between Córdoba and Granada. Its Castillo-Palacio preserves Arab defensive elements, a 12th-century tower, and 16th-century Renaissance transformations.',
  },
  {
    id: 'chapter-03',
    number: '03',
    roman: 'III',
    title: 'ARQUITECTURA Y EVOLUCIÓN URBANA',
    subtitle: 'Trazado Islámico · Viviendas · Iglesia de los Remedios',
    audioStartSec: 79.043,
    audioEndSec: 133.632,
    durationSec: 54.589,
    keyFragmentName: 'Fragmento III · La Arquitectura',
    keyFragmentDescription:
      'Fuste central de la llave, trazado como las calles escalonadas y los patios interiores.',
    narrationText:
      'El patrimonio de Zuheros no se limita a su castillo. El conjunto histórico está formado por diferentes espacios urbanos que muestran cómo fue creciendo el pueblo. Su núcleo más antiguo conserva un trazado irregular de origen islámico, mientras que otras zonas reflejan ampliaciones posteriores, especialmente las desarrolladas durante el siglo XVIII. La arquitectura tradicional también tiene un papel fundamental. Muchas viviendas presentan fachadas sencillas, construidas con materiales como la piedra y el ladrillo, patios interiores y una distribución adaptada a las características del terreno. También destaca la Iglesia de Nuestra Señora de los Remedios, construida a finales del siglo XVII y modificada posteriormente. Todos estos elementos permiten comprender cómo la población adaptó sus construcciones y su forma de vida al entorno natural.',
    subtitles: [
      {
        startSec: 79.043,
        endSec: 81.657,
        text: 'Arquitectura y evolución urbana',
        en: 'Architecture and Urban Evolution',
        fr: 'Architecture et évolution urbaine',
      },
      {
        startSec: 81.657,
        endSec: 84.968,
        text: 'El patrimonio de Zuheros no se limita a su castillo.',
        en: 'Zuheros’s heritage is not limited to its castle.',
        fr: 'Le patrimoine de Zuheros ne se limite pas à son château.',
      },
      {
        startSec: 84.968,
        endSec: 91.488,
        text: 'El conjunto histórico está formado por diferentes espacios urbanos que muestran cómo fue creciendo el pueblo.',
        en: 'The historic ensemble is made up of diverse urban spaces showing how the village grew.',
        fr: 'L’ensemble historique est formé de différents espaces urbains qui montrent comment le village s’est développé.',
      },
      {
        startSec: 91.488,
        endSec: 102.874,
        text: 'Su núcleo más antiguo conserva un trazado irregular de origen islámico, mientras que otras zonas reflejan ampliaciones posteriores, especialmente las desarrolladas durante el siglo XVIII.',
        en: 'Its oldest core preserves an irregular layout of Islamic origin, while other areas reflect later expansions, especially those developed during the eighteenth century.',
        fr: 'Son noyau le plus ancien conserve un tracé irrégulier d’origine islamique, tandis que d’autres zones reflètent des extensions ultérieures, notamment au XVIIIe siècle.',
      },
      {
        startSec: 102.874,
        endSec: 106.74,
        text: 'La arquitectura tradicional también tiene un papel fundamental.',
        en: 'Traditional architecture also plays a fundamental role.',
        fr: 'L’architecture traditionnelle joue également un rôle fondamental.',
      },
      {
        startSec: 106.74,
        endSec: 117.71,
        text: 'Muchas viviendas presentan fachadas sencillas, construidas con materiales como la piedra y el ladrillo, patios interiores y una distribución adaptada a las características del terreno.',
        en: 'Many dwellings feature simple facades built with stone and brick, interior patios, and a layout adapted to the terrain.',
        fr: 'De nombreuses maisons présentent des façades sobres en pierre et en brique, des patios intérieurs et une organisation adaptée au relief.',
      },
      {
        startSec: 117.71,
        endSec: 125.636,
        text: 'También destaca la Iglesia de Nuestra Señora de los Remedios, construida a finales del siglo XVII y modificada posteriormente.',
        en: 'Also notable is the Church of Nuestra Señora de los Remedios, built at the end of the seventeenth century and modified later.',
        fr: 'On remarque également l’église de Nuestra Señora de los Remedios, construite à la fin du XVIIe siècle et modifiée par la suite.',
      },
      {
        startSec: 125.636,
        endSec: 133.632,
        text: 'Todos estos elementos permiten comprender cómo la población adaptó sus construcciones y su forma de vida al entorno natural.',
        en: 'All these elements help us understand how the population adapted its buildings and way of life to the natural surroundings.',
        fr: 'Tous ces éléments permettent de comprendre comment la population a adapté ses constructions et son mode de vie à son environnement naturel.',
      },
    ],
    scenes: [
      {
        id: 'c3-s1',
        startSec: 79.043,
        endSec: 84.968,
        image: '/images/zuheros/zuheros-vista-general-02.jpg',
        locationTag: 'Conjunto Histórico de Zuheros',
        caption: 'Un conjunto urbano más allá del castillo-palacio.',
        shotType: 'wide',
        motion: 'pan-left',
      },
      {
        id: 'c3-s2',
        startSec: 84.968,
        endSec: 91.488,
        image: '/images/zuheros/zuheros-sierra-slope.jpg',
        locationTag: 'Evolución urbana sobre la ladera',
        caption: 'Espacios urbanos que muestran cómo fue creciendo el pueblo.',
        shotType: 'aerial-reveal',
        motion: 'push-in',
      },
      {
        id: 'c3-s3',
        startSec: 91.488,
        endSec: 97.3,
        image: '/images/zuheros/zuheros-calle-003.jpg',
        locationTag: 'Calle Cerrillo · Trazado islámico',
        caption: 'Núcleo antiguo de trazado irregular de origen islámico.',
        shotType: 'medium',
        motion: 'pan-right',
      },
      {
        id: 'c3-s4',
        startSec: 97.3,
        endSec: 102.874,
        image: '/images/zuheros/zuheros-quiet-street.jpg',
        locationTag: 'Ampliaciones del siglo XVIII',
        caption: 'Zonas desarrolladas en las ampliaciones urbanas del siglo XVIII.',
        shotType: 'medium',
        motion: 'push-in',
      },
      {
        id: 'c3-s5',
        startSec: 102.874,
        endSec: 109.518,
        image: '/images/zuheros/zuheros-corner-facade.jpg',
        locationTag: 'Arquitectura popular andaluza',
        caption: 'Fachadas sencillas, madera, forja y zócalos de piedra.',
        shotType: 'close-up',
        motion: 'drift-diagonal',
      },
      {
        id: 'c3-s6',
        startSec: 109.518,
        endSec: 113.949,
        image: '/src/assets/images/zuheros_patio_heritage_1795714439176.jpg',
        locationTag: 'Patios interiores · Piedra y ladrillo',
        caption: 'Piedra, ladrillo y patios interiores como eje de la vida doméstica.',
        shotType: 'medium',
        motion: 'rack-focus',
      },
      {
        id: 'c3-s7',
        startSec: 113.949,
        endSec: 117.71,
        image: '/images/zuheros/zuheros-calle-005.jpg',
        locationTag: 'Adaptación al relieve calizo',
        caption: 'Viviendas escalonadas en diálogo directo con la geografía del terreno.',
        shotType: 'wide',
        motion: 'tilt-up',
      },
      {
        id: 'c3-s8',
        startSec: 117.71,
        endSec: 121.6,
        image: '/images/zuheros/zuheros-iglesia-remedios-plaza.jpg',
        locationTag: 'Iglesia de Ntra. Sra. de los Remedios',
        caption: 'Construida a finales del siglo XVII junto al espolón del castillo.',
        shotType: 'wide',
        motion: 'push-in',
      },
      {
        id: 'c3-s9',
        startSec: 121.6,
        endSec: 127.031,
        image: '/images/zuheros/zuheros-iglesia-remedios-tejados.jpg',
        locationTag: 'Campanario y cubiertas de teja',
        caption: 'Arquitectura religiosa y tradicional integradas bajo los peñones.',
        shotType: 'medium',
        motion: 'pan-left',
      },
      {
        id: 'c3-s10',
        startSec: 127.031,
        endSec: 133.632,
        image: '/images/zuheros/zuheros-detalle-013.jpg',
        locationTag: 'Plaza de la Paz · Entorno natural',
        caption: 'Construcciones y modo de vida adaptados al entorno natural.',
        shotType: 'wide',
        motion: 'pull-back',
      },
    ],
    optionalEnglishSummary:
      'Beyond the castle, Zuheros’s historic core preserves an irregular Islamic layout alongside 18th-century expansions, traditional stone-and-brick patio houses, and the late 17th-century Church of Nuestra Señora de los Remedios.',
  },
  {
    id: 'chapter-04',
    number: '04',
    roman: 'IV',
    title: 'UN PATRIMONIO PROTEGIDO',
    subtitle: 'Bien de Interés Cultural · Decreto 190/2003, de 24 de junio',
    audioStartSec: 133.632,
    audioEndSec: 180.669,
    durationSec: 47.037,
    keyFragmentName: 'Fragmento IV · El Decreto',
    keyFragmentDescription:
      'Collarín de la llave que resguarda el Conjunto Histórico bajo el Decreto 190/2003.',
    narrationText:
      'El valor de Zuheros fue reconocido oficialmente en 2003, cuando la Junta de Andalucía lo declaró Bien de Interés Cultural, con la categoría de Conjunto Histórico, mediante el Decreto 190/2003, de 24 de junio. Esta declaración reconoce especialmente la conservación de su estructura urbana tradicional y la armonía entre sus construcciones y el paisaje de las Sierras Subbéticas. La protección no se centra únicamente en edificios individuales, sino también en las calles, las viviendas, los espacios públicos y la relación entre todos estos elementos. Por eso, conservar Zuheros significa proteger un conjunto que representa la memoria histórica y la identidad de sus habitantes.',
    subtitles: [
      {
        startSec: 133.632,
        endSec: 136.574,
        text: 'Declaración como patrimonio protegido',
        en: 'Protected Heritage Designation',
        fr: 'Déclaration comme patrimoine protégé',
      },
      {
        startSec: 136.574,
        endSec: 151.803,
        text: 'El valor de Zuheros fue reconocido oficialmente en 2003, cuando la Junta de Andalucía lo declaró Bien de Interés Cultural, con la categoría de Conjunto Histórico, mediante el Decreto 190/2003, de 24 de junio.',
        en: 'The value of Zuheros was officially recognized in 2003, when the Regional Government of Andalusia declared it a Site of Cultural Interest, in the Historic Ensemble category, by Decree 190/2003 of June 24.',
        fr: 'La valeur de Zuheros fut officiellement reconnue en 2003, lorsque la Junta de Andalucía le déclara Bien d’Intérêt Culturel, catégorie Ensemble Historique, par le Décret 190/2003 du 24 juin.',
      },
      {
        startSec: 151.803,
        endSec: 161.756,
        text: 'Esta declaración reconoce especialmente la conservación de su estructura urbana tradicional y la armonía entre sus construcciones y el paisaje de las Sierras Subbéticas.',
        en: 'This designation particularly recognizes the preservation of its traditional urban structure and the harmony between its buildings and the landscape of the Sierras Subbéticas.',
        fr: 'Cette déclaration reconnaît particulièrement la préservation de sa structure urbaine traditionnelle et l’harmonie entre ses constructions et le paysage des Sierras Subbéticas.',
      },
      {
        startSec: 161.756,
        endSec: 172.4,
        text: 'La protección no se centra únicamente en edificios individuales, sino también en las calles, las viviendas, los espacios públicos y la relación entre todos estos elementos.',
        en: 'The protection does not focus solely on individual buildings, but also on the streets, dwellings, public spaces, and the relationship among all these elements.',
        fr: 'La protection ne porte pas uniquement sur des édifices isolés, mais aussi sur les rues, les habitations, les espaces publics et la relation entre tous ces éléments.',
      },
      {
        startSec: 172.4,
        endSec: 180.669,
        text: 'Por eso, conservar Zuheros significa proteger un conjunto que representa la memoria histórica y la identidad de sus habitantes.',
        en: 'Therefore, preserving Zuheros means protecting an ensemble that represents the historical memory and identity of its inhabitants.',
        fr: 'C’est pourquoi préserver Zuheros signifie protéger un ensemble qui représente la mémoire historique et l’identité de ses habitants.',
      },
    ],
    scenes: [
      {
        id: 'c4-s1',
        startSec: 133.632,
        endSec: 140.579,
        image: '/images/zuheros/zuheros-vista-general-06.jpg',
        locationTag: 'Bien de Interés Cultural · Año 2003',
        caption: 'Reconocimiento oficial del Conjunto Histórico de Zuheros.',
        shotType: 'aerial-reveal',
        motion: 'pull-back',
        badgeLabel: 'Bien de Interés Cultural · Decreto 190/2003',
      },
      {
        id: 'c4-s2',
        startSec: 140.579,
        endSec: 147.8,
        image: '/images/zuheros/zuheros-patio-calle-012.jpg',
        locationTag: 'Junta de Andalucía · 24 de junio de 2003',
        caption: 'Protección jurídica del conjunto fortificado y del caserío histórico.',
        shotType: 'wide',
        motion: 'pan-right',
        badgeLabel: 'Decreto 190/2003 · Conjunto Histórico',
      },
      {
        id: 'c4-s3',
        startSec: 147.8,
        endSec: 151.803,
        image: '/images/zuheros/zuheros-castillo-04.jpg',
        locationTag: 'Patrimonio monumental protegido',
        caption: 'Conservación integral de la arquitectura histórica sobre el espolón.',
        shotType: 'wide',
        motion: 'push-in',
      },
      {
        id: 'c4-s4',
        startSec: 151.803,
        endSec: 156.9,
        image: '/images/zuheros/zuheros-sierra-subbetica-gm02.jpg',
        locationTag: 'Estructura urbana tradicional',
        caption: 'Preservación de la fisonomía tradicional frente a la sierra.',
        shotType: 'medium',
        motion: 'drift-diagonal',
      },
      {
        id: 'c4-s5',
        startSec: 156.9,
        endSec: 161.756,
        image: '/images/zuheros/zuheros-casco-viaducto.jpg',
        locationTag: 'Armonía con las Sierras Subbéticas',
        caption: 'Relación equilibrada entre las edificaciones y el paisaje del entorno.',
        shotType: 'wide',
        motion: 'pan-left',
      },
      {
        id: 'c4-s6',
        startSec: 161.756,
        endSec: 166.9,
        image: '/images/zuheros/zuheros-rincon-parroquia.jpg',
        locationTag: 'Calles, viviendas y espacios públicos',
        caption: 'La protección abarca cada calle, vivienda y perspectiva urbana.',
        shotType: 'medium',
        motion: 'push-in',
      },
      {
        id: 'c4-s7',
        startSec: 166.9,
        endSec: 172.4,
        image: '/src/assets/images/zuheros_white_streets_1795714437993.jpg',
        locationTag: 'Trama urbana protegida',
        caption: 'Espacios públicos y arquitectura popular unidos en un mismo conjunto.',
        shotType: 'close-up',
        motion: 'rack-focus',
      },
      {
        id: 'c4-s8',
        startSec: 172.4,
        endSec: 180.669,
        image: '/src/assets/images/zuheros_panoramic_future_1795714439052.jpg',
        locationTag: 'Memoria histórica e identidad',
        caption:
          'Conservar Zuheros significa proteger la identidad viva de sus habitantes.',
        shotType: 'aerial-reveal',
        motion: 'pull-back',
      },
    ],
    optionalEnglishSummary:
      'In 2003 the Regional Government of Andalusia declared Zuheros a Site of Cultural Interest (Historic Ensemble) via Decree 190/2003 of June 24, protecting its streets, dwellings, public spaces, and landscape harmony.',
  },
  {
    id: 'chapter-05',
    number: '05',
    roman: 'V',
    title: 'ZUHEROS: PRESENTE Y FUTURO',
    subtitle: 'Patrimonio Vivo · Memoria e Invitación',
    audioStartSec: 180.669,
    audioEndSec: 233.091,
    durationSec: 52.422,
    keyFragmentName: 'Fragmento V · La Memoria Viva',
    keyFragmentDescription:
      'Paletón final de la llave, puente entre las generaciones pasadas y futuras.',
    narrationText:
      'En la actualidad, Zuheros continúa siendo un lugar donde el patrimonio forma parte de la vida cotidiana. Sus calles permiten conocer la arquitectura tradicional, descubrir sus edificios históricos y observar cómo el municipio ha mantenido su carácter a pesar de los cambios ocurridos a lo largo de los siglos. Visitarlo es mucho más que contemplar un pueblo bonito. Es caminar por espacios que conservan las huellas de diferentes épocas, comprender la relación entre las personas y su territorio y valorar la importancia de proteger los lugares que forman parte de nuestra historia. Os invitamos a conocer Zuheros, recorrer sus calles y descubrir personalmente por qué este conjunto histórico merece ser conservado. Porque cada rincón tiene algo que contar y cada generación tiene la responsabilidad de mantener viva esa historia.',
    subtitles: [
      {
        startSec: 180.669,
        endSec: 183.641,
        text: 'Zuheros en la actualidad e invitación',
        en: 'Zuheros Today and Invitation',
        fr: 'Zuheros aujourd’hui et invitation',
      },
      {
        startSec: 183.641,
        endSec: 189.749,
        text: 'En la actualidad, Zuheros continúa siendo un lugar donde el patrimonio forma parte de la vida cotidiana.',
        en: 'Today, Zuheros remains a place where heritage is part of everyday life.',
        fr: 'Aujourd’hui, Zuheros reste un lieu où le patrimoine fait partie de la vie quotidienne.',
      },
      {
        startSec: 189.749,
        endSec: 205.073,
        text: 'Sus calles permiten conocer la arquitectura tradicional, descubrir sus edificios históricos y observar cómo el municipio ha mantenido su carácter a pesar de los cambios ocurridos a lo largo de los siglos.',
        en: 'Its streets allow visitors to know its traditional architecture, discover its historic buildings, and see how the village has kept its character despite changes over the centuries.',
        fr: 'Ses rues permettent de découvrir son architecture traditionnelle, ses édifices historiques et la manière dont la commune a conservé son caractère malgré les changements au fil des siècles.',
      },
      {
        startSec: 205.073,
        endSec: 209.181,
        text: 'Visitarlo es mucho más que contemplar un pueblo bonito.',
        en: 'Visiting it is much more than admiring a picturesque village.',
        fr: 'Le visiter est bien plus que contempler un beau village.',
      },
      {
        startSec: 209.181,
        endSec: 217.319,
        text: 'Es caminar por espacios que conservan las huellas de diferentes épocas, comprender la relación entre las personas y su territorio y valorar la importancia de proteger los lugares que forman parte de nuestra historia.',
        en: 'It is walking through spaces that preserve traces of different eras, understanding the bond between people and their land, and valuing the importance of protecting places that are part of our history.',
        fr: 'C’est marcher à travers des espaces qui conservent les traces de différentes époques, comprendre le lien entre les habitants et leur territoire, et mesurer l’importance de protéger les lieux qui font partie de notre histoire.',
      },
      {
        startSec: 217.319,
        endSec: 225.834,
        text: 'Os invitamos a conocer Zuheros, recorrer sus calles y descubrir personalmente por qué este conjunto histórico merece ser conservado.',
        en: 'We invite you to get to know Zuheros, walk its streets, and discover for yourself why this historic ensemble deserves to be preserved.',
        fr: 'Nous vous invitons à découvrir Zuheros, à parcourir ses rues et à comprendre personnellement pourquoi cet ensemble historique mérite d’être préservé.',
      },
      {
        startSec: 225.834,
        endSec: 233.091,
        text: 'Porque cada rincón tiene algo que contar y cada generación tiene la responsabilidad de mantener viva esa historia.',
        en: 'Because every corner has a story to tell, and each generation bears the responsibility of keeping that history alive.',
        fr: 'Car chaque recoin a quelque chose à raconter et chaque génération a la responsabilité de garder cette histoire vivante.',
      },
    ],
    scenes: [
      {
        id: 'c5-s1',
        startSec: 180.669,
        endSec: 189.749,
        image: '/images/zuheros/zuheros-corner-facade.jpg',
        locationTag: 'Patrimonio en la vida cotidiana',
        caption: 'Portales, cal blanca y macetas que mantienen vivo el pulso del pueblo.',
        shotType: 'close-up',
        motion: 'push-in',
      },
      {
        id: 'c5-s2',
        startSec: 189.749,
        endSec: 195.8,
        image: '/images/zuheros/zuheros-calle-pozo.jpg',
        locationTag: 'Calles tradicionales · Presente',
        caption: 'Calles que permiten conocer la arquitectura popular en uso diario.',
        shotType: 'medium',
        motion: 'pan-left',
      },
      {
        id: 'c5-s3',
        startSec: 195.8,
        endSec: 201.549,
        image: '/images/zuheros/zuheros-iglesia-remedios-tejados.jpg',
        locationTag: 'Edificios históricos intactos',
        caption: 'El carácter histórico del municipio preservado a lo largo de los siglos.',
        shotType: 'wide',
        motion: 'drift-diagonal',
      },
      {
        id: 'c5-s4',
        startSec: 201.549,
        endSec: 209.181,
        image: '/images/zuheros/zuheros-castillo-01.jpg',
        locationTag: 'Más allá de la postal',
        caption: 'Visitar Zuheros es adentrarse en siglos de historia compartida.',
        shotType: 'medium',
        motion: 'rack-focus',
      },
      {
        id: 'c5-s5',
        startSec: 209.181,
        endSec: 213.4,
        image: '/images/zuheros/zuheros-mirador-villa.jpg',
        locationTag: 'Huellas de distintas épocas',
        caption: 'Caminar por espacios donde convive la memoria de varias generaciones.',
        shotType: 'medium',
        motion: 'push-in',
      },
      {
        id: 'c5-s6',
        startSec: 213.4,
        endSec: 217.319,
        image: '/images/zuheros/zuheros-limestone-paisajes.jpg',
        locationTag: 'Personas y territorio',
        caption: 'Comprender el diálogo secular entre Zuheros y las Sierras Subbéticas.',
        shotType: 'wide',
        motion: 'pan-right',
      },
      {
        id: 'c5-s7',
        startSec: 217.319,
        endSec: 225.834,
        image: '/images/zuheros/zuheros-quiet-street.jpg',
        locationTag: 'Invitación · Conjunto Histórico',
        caption:
          'Os invitamos a recorrer sus calles y descubrir por qué merece ser conservado.',
        shotType: 'medium',
        motion: 'drift-diagonal',
      },
      {
        id: 'c5-s8',
        startSec: 225.834,
        endSec: 233.091,
        image: '/images/zuheros/zuheros-panoramio-wide.jpg',
        locationTag: 'Zuheros — La Llave del Tiempo',
        caption:
          'Cada generación tiene la responsabilidad de mantener viva esta historia.',
        shotType: 'aerial-reveal',
        motion: 'pull-back',
      },
    ],
    optionalEnglishSummary:
      'Today Zuheros keeps its heritage alive in daily life—an invitation to walk its streets, understand the bond between people and territory, and preserve its history for future generations.',
  },
];

export const FINAL_MESSAGE = {
  id: 'final-message',
  title: 'LA LLAVE COMPLETA',
  text: 'El tiempo transforma los lugares, pero la memoria los mantiene vivos.',
  optionalEnglish: 'Time transforms places, yet memory keeps them alive.',
  optionalFrench:
    'Le temps transforme les lieux, mais la mémoire les garde vivants.',
};

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  chapterId: string;
  chapterLabel: string;
  summary: string;
}

export const SUPPORTING_TIMELINE: TimelineEntry[] = [
  {
    id: 'tl-muslim',
    period: 'Periodo Musulmán',
    title: 'Fortaleza estratégica en las Sierras Subbéticas',
    chapterId: 'chapter-02',
    chapterLabel: 'Capítulo 02 · Orígenes e Historia',
    summary:
      'Su ubicación elevada permitió controlar el territorio y una importante vía de comunicación entre Córdoba y el Reino de Granada.',
  },
  {
    id: 'tl-12th',
    period: 'Siglo XII',
    title: 'Elementos defensivos medievales y torre principal',
    chapterId: 'chapter-02',
    chapterLabel: 'Capítulo 02 · Orígenes e Historia',
    summary:
      'El Castillo-Palacio de Zuheros conserva murallas y elementos defensivos de origen medieval, entre ellos una destacada torre del siglo XII.',
  },
  {
    id: 'tl-16th',
    period: 'Siglo XVI',
    title: 'Transformaciones renacentistas del Castillo-Palacio',
    chapterId: 'chapter-02',
    chapterLabel: 'Capítulo 02 · Orígenes e Historia',
    summary:
      'La fortaleza medieval experimentó reformas arquitectónicas de carácter renacentista que configuraron su fisonomía de castillo-palacio.',
  },
  {
    id: 'tl-17th',
    period: 'Finales del Siglo XVII',
    title: 'Iglesia de Nuestra Señora de los Remedios',
    chapterId: 'chapter-03',
    chapterLabel: 'Capítulo 03 · Arquitectura y Evolución Urbana',
    summary:
      'Construcción de uno de los edificios más representativos del casco antiguo, modificado posteriormente.',
  },
  {
    id: 'tl-18th',
    period: 'Siglo XVIII',
    title: 'Nuevas expansiones urbanas',
    chapterId: 'chapter-03',
    chapterLabel: 'Capítulo 03 · Arquitectura y Evolución Urbana',
    summary:
      'El núcleo histórico de trazado irregular islámico se expande adaptándose a la pendiente con viviendas de piedra, ladrillo y patios interiores.',
  },
  {
    id: 'tl-2003',
    period: '24 de junio de 2003',
    title: 'Declaración como Bien de Interés Cultural',
    chapterId: 'chapter-04',
    chapterLabel: 'Capítulo 04 · Un Patrimonio Protegido',
    summary:
      'Mediante el Decreto 190/2003 de la Junta de Andalucía, Zuheros recibe la categoría de Conjunto Histórico protegiendo su entramado urbano y entorno paisajístico.',
  },
  {
    id: 'tl-present',
    period: 'Presente y Futuro',
    title: 'Patrimonio vivo y memoria compartida',
    chapterId: 'chapter-05',
    chapterLabel: 'Capítulo 05 · Presente y Futuro',
    summary:
      'La conservación diaria de sus calles, viviendas y entorno natural mantiene viva la memoria e identidad cultural de Zuheros.',
  },
];

export interface VillageExplorationItem {
  id: string;
  kicker: string;
  title: string;
  image: string;
  description: string;
  architecturalDetails: string[];
  chapterId: string;
}

export const VILLAGE_SPOTS: VillageExplorationItem[] = [
  {
    id: 'spot-casco',
    kicker: 'Trazado Urbano · Origen Islámico',
    title: 'El Casco Antiguo y sus Calles Estrechas',
    image: '/images/zuheros/zuheros-calle-003.jpg',
    description:
      'El casco antiguo de Zuheros conserva un trazado irregular de origen islámico adaptado cuidadosamente a la pendiente del espolón rocoso, con expansiones urbanas documentadas a partir del siglo XVIII.',
    architecturalDetails: [
      'Calles sinuosas como Cerrillo y Pozo adaptadas al relieve calizo',
      'Fachadas encaladas que reflejan la luz serrana',
      'Integración directa entre la trama urbana y las Sierras Subbéticas',
    ],
    chapterId: 'chapter-03',
  },
  {
    id: 'spot-viviendas',
    kicker: 'Arquitectura Popular · Piedra y Ladrillo',
    title: 'Viviendas Tradicionales y Patios Interiores',
    image: '/images/zuheros/zuheros-corner-facade.jpg',
    description:
      'Las casas tradicionales combinan piedra local, ladrillo y patios interiores ventilados, dando lugar a una arquitectura sencilla, funcional y profundamente armoniosa con el paisaje.',
    architecturalDetails: [
      'Muros de mampostería de piedra caliza y ladrillo',
      'Patios interiores como núcleo doméstico y climático',
      'Cubiertas de teja cerámica adaptadas al escalonamiento del terreno',
    ],
    chapterId: 'chapter-03',
  },
  {
    id: 'spot-iglesia',
    kicker: 'Patrimonio Religioso · Finales del Siglo XVII',
    title: 'Iglesia de Nuestra Señora de los Remedios',
    image: '/images/zuheros/zuheros-iglesia-remedios-plaza.jpg',
    description:
      'Uno de los edificios más representativos del conjunto urbano de Zuheros. Fue construida a finales del siglo XVII y experimentó diversas modificaciones posteriores.',
    architecturalDetails: [
      'Portada de sillería caliza y torre campanario encalada',
      'Hito visual dentro del perfil urbano protegido',
      'Construcción iniciada a finales del siglo XVII',
    ],
    chapterId: 'chapter-03',
  },
  {
    id: 'spot-entorno',
    kicker: 'Enclave Geográfico · Provincia de Córdoba',
    title: 'Entorno Natural de las Sierras Subbéticas',
    image: '/images/zuheros/zuheros-limestone-paisajes.jpg',
    description:
      'Situado en el corazón de las Sierras Subbéticas, el diálogo constante entre el caserío blanco y los farallones rocosos define la identidad histórica y paisajística protegida por el Decreto 190/2003.',
    architecturalDetails: [
      'Altitud aproximada de 656 metros sobre el nivel del mar',
      'Relación inseparable entre casco urbano y paisaje protegido',
      'Conjunto Histórico declarado en 2003 por la Junta de Andalucía',
    ],
    chapterId: 'chapter-01',
  },
];
