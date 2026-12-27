export interface SeriesItem {
  id: string;
  block: "proyectos" | "portfolio" | "viajes";
  subCategory?: "cristianismo" | "hinduismo";
  years?: string;
  yearTabs?: string[];
  title: { es: string; en: string };
  location: { es: string; en: string };
  cover: string;
  intro: { es: string; en: string };
  fullText: { es: string; en: string };
  photos: { src: string; year?: string }[];
}

export const BLOCK_INFO = {
  proyectos: {
    title: { es: "Proyectos", en: "Projects" },
    description: {
      es: "Investigaciones documentales y antropológicas de largo recorrido desarrolladas durante años (Work in progress).",
      en: "Long-term documentary and anthropological investigations developed over years (Work in progress).",
    },
  },
  portfolio: {
    title: { es: "Portfolio", en: "Portfolio" },
    description: {
      es: "Reportajes monográficos y ensayos fotográficos cerrados en torno a una historia o comunidad concreta.",
      en: "Monographic stories and self-contained photographic essays centered on a specific community or story.",
    },
  },
  viajes: {
    title: { es: "Viajes", en: "Journeys" },
    description: {
      es: "Crónicas visuales, cuadernos de ruta y mirada personal sobre territorios y paisajes.",
      en: "Visual chronicles, travelogues, and a personal gaze across territories and landscapes.",
    },
  },
};

export const ARCHIVE: SeriesItem[] = [
  // PROYECTOS
  {
    id: "kumbh-mela",
    block: "proyectos",
    subCategory: "hinduismo",
    years: "2007–2019",
    yearTabs: ["2007", "2010", "2013", "2015", "2016", "2019"],
    title: { es: "Migraciones Religiosas: Kumbh Mela", en: "Religious Migrations: Kumbh Mela" },
    location: { es: "Prayagraj · Haridwar · Nashik · Ujjain, India", en: "Prayagraj · Haridwar · Nashik · Ujjain, India" },
    cover: "/images/proyectos/kumbh-mela/01.jpg",
    intro: {
      es: "El viaje individual o colectivo de seres humanos en busca de lugares santos. En Sangam, donde confluyen los ríos Yamuna, Ganges y el mítico Saraswati, millones de devotos se sumergen buscando purificación.",
      en: "The individual or collective journey of human beings in search of sacred places. At Sangam, where the Yamuna, Ganges, and mythical Saraswati rivers converge, millions of devotees immerse themselves seeking purification.",
    },
    fullText: {
      es: "El viaje individual o colectivo de seres humanos en busca de lugares santos. En Sangam, donde confluyen los ríos Yamuna, Ganges y el mítico Saraswati (Prayagraj), millones de devotos de todas las castas y sectas se sumergen en sus aguas buscando purificación. Allí los auténticos protagonistas son los sadhus o ascetas hindúes: hombres que renunciaron a toda pertenencia material para dedicarse a la meditación en completa austeridad (2007–2019).",
      en: "The individual or collective journey of human beings in search of sacred places. At Sangam, where the Yamuna, Ganges, and mythical Saraswati rivers converge (Prayagraj), millions of devotees from every caste and sect immerse themselves in the waters seeking purification. Here, the true protagonists are the sadhus, or Hindu ascetics—men who renounced all material possessions to devote themselves to meditation in complete austerity (2007–2019).",
    },
    photos: [
      { src: "/images/proyectos/kumbh-mela/01.jpg", year: "2013" },
      { src: "/images/proyectos/kumbh-mela/02.jpg", year: "2019" },
      { src: "/images/proyectos/kumbh-mela/03.jpg", year: "2010" },
      { src: "/images/proyectos/kumbh-mela/04.jpg", year: "2007" },
    ],
  },
  {
    id: "thaipusam",
    block: "proyectos",
    subCategory: "hinduismo",
    years: "En curso",
    title: { es: "Migraciones Religiosas: Thaipusam", en: "Religious Migrations: Thaipusam" },
    location: { es: "Batu Caves, Malasia", en: "Batu Caves, Malaysia" },
    cover: "/images/proyectos/thaipusam/01.jpg",
    intro: {
      es: "Peregrinación hindú en las cuevas de Batu donde los devotos cumplen promesas mediante penitencias físicas y ofrendas de leche en honor a Murugan.",
      en: "Hindu pilgrimage at Batu Caves where devotees fulfill vows through physical penance and milk offerings in honor of Lord Murugan.",
    },
    fullText: {
      es: "Cada año durante la luna llena del mes tamil de Thai, cientos de miles de devotos peregrinan hasta las cuevas calizas de Batu en Malasia. Tras días de ayuno y purificación, portan los kavadi —estructuras ornamentadas clavadas sobre la piel— en un estado de trance colectivo y devoción extrema.",
      en: "Each year on the full moon of the Tamil month of Thai, hundreds of thousands of devotees pilgrimage to the limestone Batu Caves in Malaysia. After days of fasting and purification, they bear the kavadi—ornate structures pierced into their skin—in a state of collective trance and extreme devotion.",
    },
    photos: [{ src: "/images/proyectos/thaipusam/01.jpg" }],
  },
  {
    id: "qoyllur-riti",
    block: "proyectos",
    subCategory: "cristianismo",
    years: "En curso",
    title: { es: "Migraciones Religiosas: Qoyllur Rit'i", en: "Religious Migrations: Qoyllur Rit'i" },
    location: { es: "Sinakara, Cusco, Perú", en: "Sinakara, Cusco, Peru" },
    cover: "/images/proyectos/qoyllur-riti/01.jpg",
    intro: {
      es: "La peregrinación más alta de los Andes, a casi 4800 metros de altitud junto a los glaciares del Ausangate, donde el sincretismo andino y cristiano se funden.",
      en: "The highest pilgrimage in the Andes, at nearly 4,800 meters beside the Ausangate glaciers, where Andean and Christian syncretism merge.",
    },
    fullText: {
      es: "Decenas de miles de peregrinos quechuas ascienden al santuario del Señor de Qoyllur Rit'i en el valle de Sinakara. Acompañados por comparsas de danzantes y los guardianes ukukus que suben hasta los glaciares del nevado Colquepunku, el rito une la veneración ancestral a los Apus con la devoción cristiana.",
      en: "Tens of thousands of Quechua pilgrims ascend to the sanctuary of the Lord of Qoyllur Rit'i in the Sinakara Valley. Accompanied by traditional dance troupes and the ukuku guardians who climb to the glaciers of Mount Colquepunku, the rite unites ancestral reverence for the Apus with Christian devotion.",
    },
    photos: [{ src: "/images/proyectos/qoyllur-riti/01.jpg" }],
  },
  {
    id: "cristianismo-etiopia",
    block: "proyectos",
    subCategory: "cristianismo",
    years: "En curso",
    title: { es: "Migraciones Religiosas: Cristianismo Ortodoxo Copto", en: "Religious Migrations: Coptic Orthodox Christianity" },
    location: { es: "Etiopía", en: "Ethiopia" },
    cover: "/images/proyectos/cristianismo-etiopia/01.jpg",
    intro: {
      es: "Multitudinarias vigilias blancas y procesiones del Timkat y Meskel en el altiplano etíope, una de las tradiciones cristianas más antiguas del mundo.",
      en: "Massive white-robed vigils and processions of Timkat and Meskel in the Ethiopian highlands, one of the world's oldest Christian traditions.",
    },
    fullText: {
      es: "Envueltos en sus mantos blancos de algodón (netela), miles de fieles participan en las ceremonias nocturnas de oración y bautismo colectivo en Etiopía, preservando una liturgia arcaica cargada de misticismo, cantos y percusión sagrada.",
      en: "Wrapped in white cotton shawls (netela), thousands of worshippers gather for nocturnal prayer vigils and collective baptism ceremonies in Ethiopia, preserving an archaic liturgy steeped in mysticism, chants, and sacred percussion.",
    },
    photos: [{ src: "/images/proyectos/cristianismo-etiopia/01.jpg" }],
  },
  {
    id: "saintes-maries",
    block: "proyectos",
    subCategory: "cristianismo",
    years: "En curso",
    title: { es: "Migraciones Religiosas: Saintes-Maries-de-la-Mer", en: "Religious Migrations: Saintes-Maries-de-la-Mer" },
    location: { es: "La Camarga, Francia", en: "Camargue, France" },
    cover: "/images/proyectos/saintes-maries/01.jpg",
    intro: {
      es: "Peregrinación gitana en la desembocadura del Ródano para llevar en procesión hasta el mar a Santa Sara, patrona del pueblo romaní.",
      en: "Romani pilgrimage at the mouth of the Rhône carrying Saint Sarah, patron saint of the Romani people, into the Mediterranean Sea.",
    },
    fullText: {
      es: "Cada mes de mayo, familias gitanas llegadas de toda Europa se congregan en Saintes-Maries-de-la-Mer (Francia) para venerar a Sara la Negra en la cripta de la iglesia fortificada y acompañarla hasta las aguas del Mediterráneo entre música, caballos y ferviente devoción.",
      en: "Each May, Romani families from across Europe gather in Saintes-Maries-de-la-Mer (France) to venerate Black Sarah in the crypt of the fortified church and escort her into the Mediterranean Sea amid music, horses, and fervent devotion.",
    },
    photos: [{ src: "/images/proyectos/saintes-maries/01.jpg" }],
  },
  {
    id: "sevilla-rocio",
    block: "proyectos",
    subCategory: "cristianismo",
    years: "En curso",
    title: { es: "Migraciones Religiosas: Semana Santa y El Rocío", en: "Religious Migrations: Holy Week & El Rocío" },
    location: { es: "Sevilla y Almonte, España", en: "Seville & Almonte, Spain" },
    cover: "/images/proyectos/sevilla-rocio/01.jpg",
    intro: {
      es: "La liturgia barroca de las calles de Sevilla y la travesía por las arenas de Doñana hacia la aldea de El Rocío.",
      en: "The baroque liturgy of Seville's streets and the crossing through the sands of Doñana toward the village of El Rocío.",
    },
    fullText: {
      es: "Un acercamiento antropológico al rito religioso en el sur de España: desde el silencio nocturno y la estética severa de las cofradías sevillanas hasta el polvo de los caminos y el fervor desbordado del Rocío Chico.",
en: "An anthropological approach to religious ritual in southern Spain: from the nocturnal silence and severe aesthetics of Seville's brotherhoods to the dusty trails and overflowing fervor of Rocío Chico.",
},
photos: [{ src: "/images/proyectos/sevilla-rocio/01.jpg" }],
},
{
id: "vidas-de-sal",
block: "proyectos",
years: "En curso",
title: { es: "Vidas de sal", en: "Lives of Salt" },
location: { es: "Argentina · Bolivia · Perú · Etiopía", en: "Argentina · Bolivia · Peru · Ethiopia" },
cover: "/images/proyectos/vidas-de-sal/01.jpg",
intro: {
es: "Del altiplano andino a 3600 metros de altitud hasta la Depresión del Danakil en Etiopía, a 115 metros bajo el nivel del mar: territorios unidos por un mismo mineral y la resistencia humana.",
en: "From the Andean altiplano at 3,600 meters of altitude to the Danakil Depression in Ethiopia, 115 meters below sea level: territories bound by a single mineral and human endurance.",
},
fullText: {
es: "Del altiplano andino a 3600 metros de altitud —en Salinas Grandes (Argentina), las ancestrales caravanas de llameros en Bolivia y los 3000 pozos comunitarios de Maras (Perú)— hasta la Depresión del Danakil en Etiopía, a 115 metros bajo el nivel del mar. Distintos territorios unidos por un mismo recurso natural y una forma de vida al límite del ser humano.",
en: "From the Andean altiplano at 3,600 meters of altitude—in Salinas Grandes (Argentina), the ancestral llama caravans of Bolivia, and the 3,000 communal salt wells of Maras (Peru)—to the Danakil Depression in Ethiopia, 115 meters below sea level. Different territories bound together by a single natural resource and a way of life pushed to human limits.",
},
photos: [
{ src: "/images/proyectos/vidas-de-sal/01.jpg" },
{ src: "/images/proyectos/vidas-de-sal/02.jpg" },
{ src: "/images/proyectos/vidas-de-sal/03.jpg" },
{ src: "/images/proyectos/vidas-de-sal/04.jpg" },
],
},
{
id: "potosi",
block: "proyectos",
years: "2001–2023",
title: { es: "Potosí, más allá de la plata", en: "Potosí, Beyond Silver" },
location: { es: "Potosí, Bolivia", en: "Potosí, Bolivia" },
cover: "/images/proyectos/potosi/01.jpg",
intro: {
es: "La Villa Imperial de Potosí, a 4070 metros de altitud, nació y se desarrolló a la sombra del Cerro Rico. Vida diaria, el microcosmos de la mina y la Caja Nacional de Salud.",
en: "The Imperial City of Potosí, at 4,070 meters above sea level, was born and grew in the shadow of Cerro Rico. Daily life, the microcosm of the mine, and the National Health Fund Hospital.",
},
fullText: {
es: "La Villa Imperial de Potosí, situada a 4070 metros de altitud en el altiplano boliviano, nació y se desarrolló a la sombra del Cerro Rico. Una historia bañada de excesos, esplendor y decadencia donde la intensa paleta de colores de su vida diaria convive con el microcosmos de la mina —una especie de casta llamada mineros— y la planta de neumología de la Caja Nacional de Salud, donde jóvenes con tuberculosis y adultos con silicosis crónica entran y salen como si fuera su segunda vivienda.",
en: "The Imperial City of Potosí, located at an altitude of 4,070 meters on the Bolivian altiplano, was born and grew in the shadow of Cerro Rico. A history steeped in excess, splendor, and decadence, where the vibrant color palette of daily life coexists with the microcosm of the mine—a kind of caste called miners—and the pulmonology ward of the National Health Fund Hospital, where young men with tuberculosis and older workers with chronic silicosis come and go as if it were a second home.",
},
photos: [
{ src: "/images/proyectos/potosi/01.jpg" },
{ src: "/images/proyectos/potosi/02.jpg" },
{ src: "/images/proyectos/potosi/03.jpg" },
{ src: "/images/proyectos/potosi/04.jpg" },
],
},
{
id: "pachamama",
block: "proyectos",
years: "En curso",
title: { es: "Pachamama, rituales de sangre", en: "Pachamama, Blood Rituals" },
location: { es: "Bolivia · Perú", en: "Bolivia · Peru" },
cover: "/images/proyectos/pachamama/01.jpg",
intro: {
es: "Ofrendas y ritos ancestrales a la Madre Tierra en los Andes: el Tinku en San Pedro de Macha (Bolivia), Chiaraje y el Yawar Fiesta en Perú.",
en: "Ancestral offerings and rites to Mother Earth in the Andes: Tinku in San Pedro de Macha (Bolivia), Chiaraje, and Yawar Fiesta in Peru.",
},
fullText: {
es: "Sacrificios humanos y de animales son ofrecidos cada año a la Pachamama o Madre Tierra; ritos andinos que perduran en el tiempo y se transmiten de generación en generación. Un recorrido antropológico desde el Tinku en San Pedro de Macha (Potosí, Bolivia) hasta Chiaraje (Canas, Cusco) y el Yawar Fiesta (Cotabambas, Perú), donde sus protagonistas mantienen vivas tradiciones grabadas a fuego sobre su ADN.",
en: "Human and animal sacrifices are offered each year to Pachamama, or Mother Earth—Andean rites that endure through time and pass from generation to generation. An anthropological journey from Tinku in San Pedro de Macha (Potosí, Bolivia) to Chiaraje (Canas, Cusco) and Yawar Fiesta (Cotabambas, Peru), where communities keep alive traditions etched into their DNA.",
},
photos: [
{ src: "/images/proyectos/pachamama/01.jpg" },
{ src: "/images/proyectos/pachamama/02.jpg" },
{ src: "/images/proyectos/pachamama/03.jpg" },
],
},
// PORTFOLIO
{
id: "kawah-ijen",
block: "portfolio",
title: { es: "Esclavos del Kawah Ijen", en: "Slaves of Kawah Ijen" },
location: { es: "Java, Indonesia", en: "Java, Indonesia" },
cover: "/images/portfolio/kawah-ijen/01.jpg",
intro: {
es: "En las fauces del volcán Kawah Ijen, los mineros ascienden 300 metros entre fumarolas tóxicas cargando 70 kilogramos de azufre sobre sus hombros.",
en: "Inside the crater of the Kawah Ijen volcano, miners climb 300 vertical meters through toxic sulfur fumes carrying 70 kilograms on their shoulders.",
},
fullText: {
es: "En las fauces del volcán Kawah Ijen, los mineros ascienden 300 metros de desnivel entre fumarolas tóxicas cargando 70 kilogramos de azufre sobre sus hombros. Sin maquinaria ni descanso los 365 días del año, frente a la belleza engañosa de un lago turquesa envenenado de ácidos: el vía crucis del azufre.",
en: "Inside the crater of the Kawah Ijen volcano, miners climb 300 vertical meters through toxic sulfur fumes carrying 70 kilograms on their shoulders. No machinery, no rest 365 days a year, beside the deceptive beauty of an acid-poisoned turquoise lake: the sulfur Way of the Cross.",
},
photos: [{ src: "/images/portfolio/kawah-ijen/01.jpg" }, { src: "/images/portfolio/kawah-ijen/02.jpg" }],
},
{
id: "mazamarrero",
block: "portfolio",
title: { es: "Mazamarrero, el alpinista marino", en: "Mazamarrero, the Marine Mountaineer" },
location: { es: "Costa del Pacífico, Perú", en: "Pacific Coast, Peru" },
cover: "/images/portfolio/mazamarrero/01.jpg",
intro: {
es: "Colgado de una cuerda y toreando las olas de un Océano Pacífico severo, Maza espera su momento para arrancar el marisco adherido a las rocas.",
en: "Hanging from a rope and dodging the swells of an unforgiving Pacific Ocean, Maza waits for his moment to harvest shellfish clinging to the cliffs.",
},
fullText: {
es: "Colgado de una cuerda y toreando las olas de un Océano Pacífico severo, Maza espera su momento para arrancar el marisco adherido a las rocas. Como un escalador curtido en la pared, combina técnica vertical, precisión y veinte años de respeto absoluto hacia un mar salvaje.",
en: "Hanging from a rope and dodging the swells of an unforgiving Pacific Ocean, Maza waits for his moment to harvest shellfish clinging to the cliffs. Like a seasoned rock climber, he combines vertical technique, precision, and twenty years of deep respect for a wild sea.",
},
photos: [{ src: "/images/portfolio/mazamarrero/01.jpg" }, { src: "/images/portfolio/mazamarrero/02.jpg" }],
},
{
id: "mani-rimdu",
block: "portfolio",
years: "2006, 2010",
title: { es: "Mani Rimdu en el Valle de Khumbu", en: "Mani Rimdu in the Khumbu Valley" },
location: { es: "Monasterios de Thami y Tengboche, Nepal", en: "Thami & Tengboche Monasteries, Nepal" },
cover: "/images/portfolio/mani-rimdu/01.jpg",
intro: {
es: "A los pies del Ama Dablam, los lamas sherpas celebran durante nueve días el festival Mani Rimdu con danzas teatrales de máscaras sagradas.",
en: "At the foot of Ama Dablam, Sherpa lamas celebrate the nine-day Mani Rimdu festival with theatrical sacred masked dances.",
},
fullText: {
es: "A los pies de la montaña sagrada Ama Dablam, en los monasterios sherpas de Thami y Tengboche, los lamas celebran durante nueve días el festival Mani Rimdu para honrar a Guru Rimpoche. Una ceremonia de oración, meditación y ofrendas donde las danzas teatrales con máscaras sagradas —algunas bufonescas, pero cargadas de espíritu místico— escenifican la derrota de los demonios de la mente humana.",
en: "At the foot of the sacred Ama Dablam mountain, in the Sherpa monasteries of Thami and Tengboche, lamas celebrate the nine-day Mani Rimdu festival to honor Guru Rinpoche. A ceremony of prayer, meditation, and offerings where theatrical masked dances—some buffoonish, yet deeply mystical—portray the defeat of the demons within the human mind.",
},
photos: [{ src: "/images/portfolio/mani-rimdu/01.jpg" }, { src: "/images/portfolio/mani-rimdu/02.jpg" }],
},
{
id: "tratado-pirineos",
block: "portfolio",
title: { es: "Tratado de los Pirineos", en: "Treaty of the Pyrenees" },
location: { es: "Euskal Herria · España · Francia", en: "Basque Country · Spain · France" },
cover: "/images/portfolio/tratado-pirineos/01.jpg",
intro: {
es: "Un recorrido histórico y sociocultural a lo largo de la frontera delimitada en 1659 desde el Río Bidasoa hasta el Mediterráneo.",
en: "A historical and sociocultural journey along the border delimited in 1659 from the Bidasoa River to the Mediterranean.",
},
fullText: {
es: "En 1659 se firmó el Tratado de los Pirineos entre las coronas de España y Francia en las aguas del Río Bidasoa (Gipuzkoa), delimitando las fronteras actuales. Un recorrido histórico y sociocultural a lo largo de toda la línea divisoria —desde Hendaye y el Pirineo Navarro hasta la Cerdanya y Perpignan— lleno de tradiciones y convivencia.",
en: "In 1659, the Treaty of the Pyrenees was signed between the crowns of Spain and France on the waters of the Bidasoa River (Gipuzkoa), defining today’s borders. A historical and sociocultural journey along the entire dividing line—from Hendaye and the Navarrese Pyrenees to Cerdanya and Perpignan—filled with traditions and shared stories.",
},
photos: [{ src: "/images/portfolio/tratado-pirineos/01.jpg" }],
},
{
id: "fiesta-taquile",
block: "portfolio",
title: { es: "Fiesta Santiago de Taquile", en: "Santiago Festival in Taquile" },
location: { es: "Lago Titicaca, Perú", en: "Lake Titicaca, Peru" },
cover: "/images/portfolio/fiesta-taquile/01.jpg",
intro: {
es: "Celebración ancestral en la isla de Taquile, a 3950 metros sobre el Lago Titicaca, donde el arte textil y la música marcan la identidad comunal.",
en: "Ancestral celebration on Taquile Island, 3,950 meters high on Lake Titicaca, where textile art and music define communal identity.",
},
fullText: {
es: "En las alturas del Lago Titicaca, la comunidad quechua de la isla de Taquile celebra la festividad de Santiago con danzas, flautas de caña y sus célebres tejidos declarados Patrimonio Cultural Inmaterial de la Humanidad.",
en: "High on Lake Titicaca, the Quechua community of Taquile Island celebrates the festival of Santiago with dances, reed flutes, and their renowned textiles declared Intangible Cultural Heritage of Humanity.",
},
photos: [{ src: "/images/portfolio/fiesta-taquile/01.jpg" }],
},
{
id: "iglesias-etiopia",
block: "portfolio",
title: { es: "Iglesias del norte", en: "Churches of the North" },
location: { es: "Lalibela · Tigray · Lago Tana, Etiopía", en: "Lalibela · Tigray · Lake Tana, Ethiopia" },
cover: "/images/portfolio/iglesias-etiopia/01.jpg",
intro: {
es: "Once iglesias excavadas en la roca del siglo XII en Lalibela y los monasterios colgados en los acantilados de Tigray y el Lago Tana.",
en: "Eleven 12th-century rock-hewn churches in Lalibela and the cliffside monasteries of Tigray and Lake Tana.",
},
fullText: {
es: "En Lalibela, considerada la Meca del cristianismo ortodoxo etíope, once iglesias excavadas en la roca durante el siglo XII se comunican mediante pasadizos laberínticos y túneles. Un recorrido espiritual que se extiende hacia los monasterios colgados en los acantilados de Tigray y las islas del Lago Tana.",
en: "In Lalibela, considered the Mecca of Ethiopian Orthodox Christianity, eleven rock-hewn churches carved in the 12th century are connected by labyrinthine passages and tunnels. A spiritual journey extending to cliffside monasteries in Tigray and the islands of Lake Tana.",
},
photos: [{ src: "/images/portfolio/iglesias-etiopia/01.jpg" }],
},
{
id: "indios-chipaya",
block: "portfolio",
title: { es: "Indios Chipaya", en: "Chipaya People" },
location: { es: "Oruro, Bolivia", en: "Oruro, Bolivia" },
cover: "/images/portfolio/indios-chipaya/01.jpg",
intro: {
es: "Uno de los pueblos más antiguos del altiplano boliviano, guardianes de una lengua y arquitectura ancestral junto al Salar de Coipasa.",
en: "One of the oldest peoples of the Bolivian altiplano, guardians of an ancestral language and architecture beside the Coipasa salt flat.",
},
fullText: {
es: "Asentados en las áridas llanuras salinas cercanas al Salar de Coipasa, los Chipaya conservan una lengua milenaria (uru-chipaya), sus viviendas circulares de adobe llamadas phutukus y un sistema ancestral de manejo del agua en condiciones climáticas extremas.",
en: "Settled on the arid saline plains near the Coipasa salt flat, the Chipaya preserve an ancient language (Uru-Chipaya), their circular adobe dwellings known as phutukus, and an ancestral water-management system in extreme climatic conditions.",
},
photos: [{ src: "/images/portfolio/indios-chipaya/01.jpg" }],
},
{
id: "dalai-lama",
block: "portfolio",
title: { es: "XIV Dalai Lama — Tensin Guiatso", en: "14th Dalai Lama — Tenzin Gyatso" },
location: { es: "Dharamsala, India", en: "Dharamsala, India" },
cover: "/images/portfolio/dalai-lama/01.jpg",
intro: {
es: "Retrato documental en el exilio de Dharamsala de Tensin Guiatso, Premio Nobel de la Paz y líder espiritual del pueblo tibetano.",
en: "Documentary portrait in Dharamsala exile of Tenzin Gyatso, Nobel Peace Prize laureate and spiritual leader of the Tibetan people.",
},
fullText: {
es: "Reconocido a los dos años como la decimocuarta encarnación en el linaje de los Dalai Lamas, tras el exilio en 1959 estableció en Dharamsala las bases para preservar la cultura, la educación y las tradiciones del pueblo tibetano. Su defensa de los valores humanos básicos y la compasión le valió el Premio Nobel de la Paz en 1989.",
en: "Recognized at age two as the fourteenth incarnation in the lineage of the Dalai Lamas, following exile in 1959 he laid the foundations in Dharamsala to preserve the culture, education, and traditions of the Tibetan people. His advocacy for basic human values and compassion earned him the Nobel Peace Prize in 1989.",
},
photos: [{ src: "/images/portfolio/dalai-lama/01.jpg" }],
},
{
id: "mamacha-carmen",
block: "portfolio",
title: { es: "Mamacha Carmen de Paucartambo", en: "Mamacha Carmen of Paucartambo" },
location: { es: "Paucartambo, Cusco, Perú", en: "Paucartambo, Cusco, Peru" },
cover: "/images/portfolio/mamacha-carmen/01.jpg",
intro: {
es: "Danzas rituales, máscaras satíricas y devoción mestiza en los Andes peruanos durante la festividad de la Virgen del Carmen.",
en: "Ritual dances, satirical masks, and mestizo devotion in the Peruvian Andes during the festival of the Virgin of Carmen.",
},
fullText: {
es: "Durante tres días en Paucartambo, decenas de comparsas como los Saqras, Qhapaq Qolla y Qhapaq Negro toman las calles empedradas con coreografías que narran la historia colonial, el comercio andino y la fe popular.",
en: "For three days in Paucartambo, dozens of dance troupes such as the Saqras, Qhapaq Qolla, and Qhapaq Negro take over the cobbled streets with choreographies recounting colonial history, Andean trade, and popular faith.",
},
photos: [{ src: "/images/portfolio/mamacha-carmen/01.jpg" }],
},
// VIAJES
{
id: "ladakh",
block: "viajes",
title: { es: "Ladakh, el Pequeño Tíbet", en: "Ladakh, Little Tibet" },
location: { es: "Jammu & Kashmir, India", en: "Jammu & Kashmir, India" },
cover: "/images/viajes/ladakh/01.jpg",
intro: {
es: "Rodeada de pasos a 5000 metros en el extremo norte de la India, la región de Ladakh conserva intacta su espiritualidad budista.",
en: "Surrounded by 5,000-meter mountain passes in northernmost India, Ladakh preserves its Tibetan Buddhist spirituality intact.",
},
fullText: {
es: "Rodeada de montañas y pasos que alcanzan los 5000 metros en el extremo norte de la India, la región de Ladakh —conocida como el “Pequeño Tíbet”— conserva intacta su espiritualidad budista. Entre monasterios aislados y ríos como el Zanskar o el Indo, la vida transcurre al ritmo de los largos inviernos.",
en: "Surrounded by mountains and high passes reaching 5,000 meters in northernmost India, the region of Ladakh—known as “Little Tibet”—preserves its Tibetan Buddhist spirituality intact. Amid isolated monasteries and rivers like the Zanskar and the Indus, life unfolds to the rhythm of long winters.",
},
photos: [{ src: "/images/viajes/ladakh/01.jpg" }],
},
{
id: "trekking-nepal",
block: "viajes",
title: { es: "Rutas Trekking en Nepal", en: "Trekking Routes in Nepal" },
location: { es: "Everest · Annapurna · Helambu-Langtang, Nepal", en: "Everest · Annapurna · Helambu-Langtang, Nepal" },
cover: "/images/viajes/trekking-nepal/01.jpg",
intro: {
es: "Partir de 1500 metros y alcanzar los 5000 metros de los pasos más elevados del Himalaya: una pausa temporal entre la tierra y el cielo.",
en: "Setting out from 1,500 meters to reach the 5,000-meter high passes of the Himalaya: a timeless pause between earth and sky.",
},
fullText: {
es: "Caminar por Nepal. Iniciar cualquier ruta de trekking es una pequeña aventura, un descubrimiento, un placer sensorial. Partir de 1500 metros sobre el nivel del mar y alcanzar los 5000 metros de los pasos más elevados a través de bosques, ríos, gargantas y montañas. Nepal dibuja el territorio de la sonrisa; una pausa temporal entre la tierra y el cielo.",
en: "Walking through Nepal. Starting any trekking route is a small adventure, a discovery, a sensory pleasure. Setting out from 1,500 meters above sea level to reach the 5,000-meter high passes across forests, rivers, gorges, and mountains. Nepal sketches the land of smiles—a timeless pause between earth and sky.",
},
photos: [{ src: "/images/viajes/trekking-nepal/01.jpg" }],
},
{
id: "iran",
block: "viajes",
title: { es: "República Islámica de Irán", en: "Islamic Republic of Iran" },
location: { es: "Irán", en: "Iran" },
cover: "/images/viajes/iran/01.jpg",
intro: {
es: "Crónica visual a través de la arquitectura persa, los bazares centenarios y la hospitalidad cotidiana de sus ciudades históricas.",
en: "Visual chronicle across Persian architecture, centuries-old bazaars, and the everyday hospitality of its historic cities.",
},
fullText: {
es: "Un recorrido visual por la antigua Persia: desde las cúpulas turquesas de Isfahán y los callejones de adobe de Yazd hasta la vida cotidiana en Shiraz y Teherán, donde la poesía y la hospitalidad marcan cada encuentro.",
en: "A visual journey through ancient Persia: from the turquoise domes of Isfahan and the adobe alleys of Yazd to everyday life in Shiraz and Tehran, where poetry and hospitality shape every encounter.",
},
photos: [{ src: "/images/viajes/iran/01.jpg" }],
},
{
id: "valle-sagrado",
block: "viajes",
title: { es: "Valle Sagrado de los Incas", en: "Sacred Valley of the Incas" },
location: { es: "Machu Picchu · Valle de Urubamba, Perú", en: "Machu Picchu · Urubamba Valley, Peru" },
cover: "/images/viajes/valle-sagrado/01.jpg",
intro: {
es: "Andenerías, pueblos quechuas y santuarios de piedra entre el río Urubamba y las cumbres nubladas de Machu Picchu.",
en: "Agricultural terraces, Quechua villages, and stone sanctuaries between the Urubamba River and the misty peaks of Machu Picchu.",
},
fullText: {
es: "Crónica fotográfica por el Valle de Urubamba y Machu Picchu: mercados campesinos, tejidos ancestrales y la arquitectura monumental inca integrada en la geografía vertical de los Andes peruanos.",
en: "Photographic chronicle through the Urubamba Valley and Machu Picchu: rural markets, ancestral textiles, and monumental Inca architecture woven into the vertical geography of the Peruvian Andes.",
},
photos: [{ src: "/images/viajes/valle-sagrado/01.jpg" }],
},
{
id: "buenos-aires",
block: "viajes",
title: { es: "Buenos Aires", en: "Buenos Aires" },
location: { es: "Argentina", en: "Argentina" },
cover: "/images/viajes/buenos-aires/01.jpg",
intro: {
es: "Cuaderno urbano entre los cafés históricos, milongas y barrios portuarios de Buenos Aires.",
en: "Urban notebook across the historic cafés, milongas, and port neighborhoods of Buenos Aires.",
},
fullText: {
es: "Mirada callejera y silenciosa por San Telmo, La Boca y el centro porteño: arquitectura europea decadente, retratos cotidianos y la melancolía luminosa del Río de la Plata.",
en: "Quiet street gaze through San Telmo, La Boca, and downtown Buenos Aires: weathered European architecture, everyday portraits, and the luminous melancholy of the Río de la Plata.",
},
photos: [{ src: "/images/viajes/buenos-aires/01.jpg" }],
},
{
id: "valles-calchaquies",
block: "viajes",
title: { es: "Valles Calchaquíes y Tren a las Nubes", en: "Calchaquí Valleys & Train to the Clouds" },
location: { es: "Salta y Jujuy, Argentina", en: "Salta & Jujuy, Argentina" },
cover: "/images/viajes/valles-calchaquies/01.jpg",
intro: {
es: "Quebradas multicolores, cardones gigantes y la vía férrea de alta montaña en el noroeste argentino.",
en: "Multicolored gorges, giant cacti, and the high-altitude railway across northwestern Argentina.",
},
fullText: {
es: "Recorrido por los pueblos de adobe de los Valles Calchaquíes y el ascenso del Tren a las Nubes por la Puna salteña hasta el viaducto La Polvorilla a 4200 metros de altitud.",
en: "Journey through the adobe towns of the Calchaquí Valleys and the ascent of the Train to the Clouds across the Salta Puna up to the La Polvorilla viaduct at 4,200 meters.",
},
photos: [{ src: "/images/viajes/valles-calchaquies/01.jpg" }],
},
{
id: "uyuni-tour",
block: "viajes",
title: { es: "Uyuni Tour", en: "Uyuni Tour" },
location: { es: "Salar de Uyuni y Lípez, Bolivia", en: "Salar de Uyuni & Lípez, Bolivia" },
cover: "/images/viajes/uyuni-tour/01.jpg",
intro: {
es: "Inmensidad blanca del mayor desierto de sal del mundo y las lagunas altiplánicas de colores minerales.",
en: "White immensity of the world's largest salt flat and the mineral-colored altiplano lagoons.",
},
fullText: {
es: "Travesía por el desierto de sal de Uyuni, la Isla Incahuasi y la reserva Eduardo Avaroa: horizontes infinitos donde cielo y tierra pierden toda frontera.",
en: "Crossing the Uyuni salt desert, Incahuasi Island, and the Eduardo Avaroa reserve: infinite horizons where sky and earth lose all boundary.",
},
photos: [{ src: "/images/viajes/uyuni-tour/01.jpg" }],
},
{
id: "gotico-euskal-herria",
block: "viajes",
title: { es: "Arte Gótico en Euskal Herria", en: "Gothic Art in the Basque Country" },
location: { es: "Euskal Herria", en: "Basque Country" },
cover: "/images/viajes/gotico-euskal-herria/01.jpg",
intro: {
es: "Luz y piedra en catedrales, colegiatas y templos góticos del País Vasco y Navarra.",
en: "Light and stone in Gothic cathedrals, collegiate churches, and temples across the Basque Country and Navarre.",
},
fullText: {
es: "Estudio arquitectónico y lumínico sobre el patrimonio gótico vasco-navarro: bóvedas, claustros y retablos fotografiados en silencio.",
en: "Architectural and light study of Basque-Navarrese Gothic heritage: vaults, cloisters, and altarpieces photographed in silence.",
},
photos: [{ src: "/images/viajes/gotico-euskal-herria/01.jpg" }],
},
];
