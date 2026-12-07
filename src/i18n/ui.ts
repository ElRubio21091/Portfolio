// Todos los textos del portfolio en los tres idiomas.
// Inglés es el idioma por defecto. Las listas (habilidades, certificados...)
// van en el MISMO ORDEN en los tres idiomas: las imágenes se asignan por posición.
// Los textos con <strong> se pintan como HTML (set:html).

export const languages = {
  en: 'EN',
  es: 'ES',
  ca: 'CA',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

// Texto de relleno para la sección 7 Hábitos (se sustituirá por el texto real).
const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
const LOREM_SHORT = [
  'Lorem ipsum dolor sit amet',
  'Consectetur adipiscing elit',
  'Sed do eiusmod tempor',
];
// kind: 'received' (frase que me dijeron) o 'said' (frase que dije yo).
const LOREM_PHRASES = [
  { text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', kind: 'received' },
  { text: 'Sed do eiusmod tempor incididunt ut labore et dolore.', kind: 'said' },
  { text: 'Ut enim ad minim veniam, quis nostrud exercitation.', kind: 'received' },
  { text: 'Duis aute irure dolor in reprehenderit in voluptate.', kind: 'said' },
];

const en = {
  meta: {
    title: 'Raúl | Portfolio',
    description: "Raúl's portfolio, web developer.",
  },
  nav: {
    about: 'about me',
    cv: 'résumé',
    skills: 'skills',
    paradigm: 'paradigm',
    habits: '7 habits',
    project: 'project',
    certificates: 'certificates',
    language: 'Language',
  },
  hero: {
    hello: 'const greeting = "Hello, world";',
    title: "I'm Raúl,<br />web developer.",
    lead: 'I learn by building things. This is my portfolio.',
    cta: 'View résumé',
    photoAlt: 'Photo of Raúl',
  },
  about: {
    title: 'About me',
    paragraphs: [
      "I'm a <strong>motivated and hard-working</strong> person: I like to give my best, whether I'm finishing a task or solving a problem. I enjoy <strong>helping others</strong>, learning new things and taking on challenges to get a little better every day.",
      'I studied <strong>Web Application Development (DAW)</strong> at <strong>SA Palomera</strong>, where I built a solid foundation in <strong>web development, programming and problem solving</strong>. I also studied <strong>Video Game Development</strong> at a programming academy, which let me explore my interest in programming, creativity and interactive technologies.',
      'It all started when I was a kid with <strong>Scratch</strong>: I discovered how fun it is to create things with code and to understand how the pieces of a program fit together. Since then, programming has become an important part of my interests and my career goals.',
      'I come from a <strong>family of programmers and web designers</strong>: my brother, my cousin and my uncle work in the industry. Their example has inspired me to keep developing my skills and to build a career in technology and software development.',
    ],
    closing:
      'I see myself as a <strong>curious, adaptable and committed</strong> person, always willing to learn, take on new challenges and contribute to the team.',
  },
  cv: {
    title: 'Résumé',
    text: 'My résumé in Europass format. You can view it or download it as a PDF.',
    open: 'Open Europass CV',
    download: 'Download PDF',
  },
  skills: {
    title: 'Skills',
    technical: '// technical',
    personal: '// personal',
    technicalItems: [
      { nombre: 'JavaScript' },
      { nombre: 'HTML' },
      { nombre: 'C#' },
      { nombre: 'Languages', detalle: 'Spanish · Catalan · English' },
    ],
    personalItems: [
      { nombre: 'Smart work', detalle: 'I organize and prioritize to work better, not just more.' },
      { nombre: 'Good communication', detalle: 'I explain myself clearly and I know how to listen.' },
      { nombre: 'Easily motivated', detalle: 'A new challenge gives me the energy to get started.' },
      { nombre: 'Attention to detail', detalle: "I review my work until it's right." },
    ],
  },
  paradigm: {
    title: 'Personal paradigm',
    intro: 'My principles, arranged in three levels: the bottom holds up the top.',
    levels: [
      { etiqueta: 'top', puntos: ['Always be on time.'] },
      {
        etiqueta: 'growth',
        puntos: ['Develop and strengthen your passions.', 'A good attitude is the key to success.'],
      },
      {
        etiqueta: 'foundations',
        puntos: [
          'Exercise, eat well and take care of the people you consider family.',
          'Working as a team, dreams come true.',
          'Live and let live.',
        ],
      },
    ],
  },
  habits: {
    title: '7 Habits',
    intro: 'The habits from “The 7 Habits of Highly Effective People” (Stephen R. Covey), applied to my life.',
    habitLabel: 'habit',
    proactive: {
      title: 'Be proactive',
      subtitle: 'An example of proactivity in my life',
      paragraphs: [LOREM, LOREM],
    },
    mission: {
      title: 'Begin with the end in mind',
      subtitle: 'My mission statement',
      text: LOREM,
      pdf: 'View mission statement (PDF)',
    },
    priorities: {
      title: 'First things first',
      subtitle: 'My priorities: rocks, pebbles and sand',
      intro: LOREM,
      levels: [
        { name: 'Rocks', hint: 'What matters most', items: LOREM_SHORT },
        { name: 'Pebbles', hint: 'Important, but they can wait', items: LOREM_SHORT },
        { name: 'Sand', hint: 'Small things that fill the gaps', items: LOREM_SHORT },
      ],
    },
    winWin: {
      title: 'Think win-win',
      subtitle: 'An example of a win-win situation in my life',
      me: 'I win',
      other: 'You win',
      paragraphs: [LOREM],
    },
    empathy: {
      title: 'Seek first to understand, then to be understood',
      subtitle: 'Empathetic phrases I have received or said',
      received: 'Received',
      said: 'Said by me',
      phrases: LOREM_PHRASES,
    },
    synergy: {
      title: 'Synergize',
      subtitle: 'An example of synergy in my life',
      paragraphs: [LOREM],
    },
    balance: {
      title: 'Sharpen the saw',
      subtitle: 'My personal balance across the 4 dimensions',
      intro: LOREM,
      dimensions: [
        { name: 'Physical', hint: 'Body and health', items: LOREM_SHORT },
        { name: 'Social / emotional', hint: 'Relationships and feelings', items: LOREM_SHORT },
        { name: 'Mental', hint: 'Learning and growth', items: LOREM_SHORT },
        { name: 'Spiritual', hint: 'Values and purpose', items: LOREM_SHORT },
      ],
    },
  },
  project: {
    title: 'Personal project',
    description:
      'Private Android gallery for keeping images, videos and GIFs on your phone, organized with tags (franchise, character…), filters and automatic rules. Everything is stored locally: no server, no account and nothing shows up in the system gallery. It includes a PIN lock and encrypted backups.',
    button: 'View on GitHub',
    imageAlt: 'Image of',
  },
  certificates: {
    title: 'Certificates',
    intro: 'Training and courses I have completed. Click one to see it full size.',
    altPrefix: 'Certificate',
    titles: [
      'V7 · Video game creation with Unity (advanced, projects)',
      'V6 · Video game creation with Unity (intermediate)',
      'V5 · Video game creation with Unity (beginner)',
      'V4 · Video game creation with Unreal, Stencyl and Roblox',
      'V3 · Video game creation with Scratch (advanced)',
      'GBL · Minecraft Exploration, Galaxy, architecture and Redstone Lab',
      '13th National Reading Aloud Contest',
    ],
  },
};

type Dictionary = typeof en;

const es: Dictionary = {
  meta: {
    title: 'Raúl | Portfolio',
    description: 'Portfolio de Raúl, desarrollador web.',
  },
  nav: {
    about: 'sobre mí',
    cv: 'currículum',
    skills: 'habilidades',
    paradigm: 'paradigma',
    habits: '7 hábitos',
    project: 'proyecto',
    certificates: 'certificados',
    language: 'Idioma',
  },
  hero: {
    hello: 'const saludo = "Hola, mundo";',
    title: 'Soy Raúl,<br />desarrollador web.',
    lead: 'Aprendo construyendo cosas. Este es mi portfolio.',
    cta: 'Ver currículum',
    photoAlt: 'Foto de Raúl',
  },
  about: {
    title: 'Sobre mí',
    paragraphs: [
      'Soy una persona <strong>motivada y trabajadora</strong>: me gusta dar lo mejor de mí, ya sea completando una tarea o resolviendo un problema. Disfruto <strong>ayudando a los demás</strong>, aprendiendo cosas nuevas y afrontando retos para mejorar un poco cada día.',
      'Estudié <strong>Desarrollo de Aplicaciones Web (DAW)</strong> en <strong>SA Palomera</strong>, donde construí una base sólida en <strong>desarrollo web, programación y resolución de problemas</strong>. También cursé <strong>Desarrollo de Videojuegos</strong> en una academia de programación, lo que me permitió explorar mi interés por la programación, la creatividad y las tecnologías interactivas.',
      'Todo empezó de pequeño con <strong>Scratch</strong>: descubrí lo divertido que es crear cosas con código y entender cómo encajan las piezas de un programa. Desde entonces, programar se ha convertido en una parte importante de mis intereses y de mis objetivos profesionales.',
      'Vengo de una <strong>familia de programadores y diseñadores web</strong>: mi hermano, mi primo y mi tío trabajan en el sector. Su ejemplo me ha inspirado a seguir desarrollando mis habilidades y a construir una carrera en tecnología y desarrollo de software.',
    ],
    closing:
      'Me considero una persona <strong>curiosa, adaptable y comprometida</strong>, siempre dispuesta a aprender, asumir nuevos retos y aportar al equipo.',
  },
  cv: {
    title: 'Currículum',
    text: 'Mi currículum en formato Europass. Puedes verlo o descargarlo en PDF.',
    open: 'Abrir CV Europass',
    download: 'Descargar PDF',
  },
  skills: {
    title: 'Habilidades',
    technical: '// técnicas',
    personal: '// personales',
    technicalItems: [
      { nombre: 'JavaScript' },
      { nombre: 'HTML' },
      { nombre: 'C#' },
      { nombre: 'Idiomas', detalle: 'Castellano · Catalán · Inglés' },
    ],
    personalItems: [
      { nombre: 'Trabajo inteligente', detalle: 'Organizo y priorizo para trabajar mejor, no solo más.' },
      { nombre: 'Buena comunicación', detalle: 'Me explico con claridad y sé escuchar.' },
      { nombre: 'Me motivo fácilmente', detalle: 'Un reto nuevo me da energía para empezar.' },
      { nombre: 'Atención al detalle', detalle: 'Reviso lo que hago hasta que queda bien.' },
    ],
  },
  paradigm: {
    title: 'Paradigma personal',
    intro: 'Mis principios, ordenados en tres niveles: lo de abajo sostiene lo de arriba.',
    levels: [
      { etiqueta: 'cima', puntos: ['Sé siempre puntual.'] },
      {
        etiqueta: 'crecimiento',
        puntos: ['Desarrolla y fortalece tus pasiones.', 'Una buena actitud es la clave del éxito.'],
      },
      {
        etiqueta: 'cimientos',
        puntos: [
          'Haz ejercicio, come bien y cuida a quienes consideras familia.',
          'Trabajando en equipo, los sueños se cumplen.',
          'Vive y deja vivir.',
        ],
      },
    ],
  },
  habits: {
    title: '7 Hábitos',
    intro: 'Los hábitos de «Los 7 hábitos de la gente altamente efectiva» (Stephen R. Covey), aplicados a mi vida.',
    habitLabel: 'hábito',
    proactive: {
      title: 'Sé proactivo',
      subtitle: 'Un ejemplo de proactividad en mi vida',
      paragraphs: [LOREM, LOREM],
    },
    mission: {
      title: 'Empieza con un fin en mente',
      subtitle: 'Mi declaración de misión',
      text: LOREM,
      pdf: 'Ver declaración de misión (PDF)',
    },
    priorities: {
      title: 'Primero lo primero',
      subtitle: 'Mis prioridades: rocas, piedras y arena',
      intro: LOREM,
      levels: [
        { name: 'Rocas', hint: 'Lo más importante', items: LOREM_SHORT },
        { name: 'Piedras', hint: 'Importante, pero puede esperar', items: LOREM_SHORT },
        { name: 'Arena', hint: 'Lo pequeño que rellena los huecos', items: LOREM_SHORT },
      ],
    },
    winWin: {
      title: 'Piensa en ganar-ganar',
      subtitle: 'Un ejemplo de ganar-ganar en mi vida',
      me: 'Yo gano',
      other: 'Tú ganas',
      paragraphs: [LOREM],
    },
    empathy: {
      title: 'Busca primero entender, luego ser entendido',
      subtitle: 'Frases empáticas que he recibido o dicho',
      received: 'Recibida',
      said: 'Dicha por mí',
      phrases: LOREM_PHRASES,
    },
    synergy: {
      title: 'Sinergiza',
      subtitle: 'Un ejemplo de sinergia en mi vida',
      paragraphs: [LOREM],
    },
    balance: {
      title: 'Afila la sierra',
      subtitle: 'Mi equilibrio personal en las 4 dimensiones',
      intro: LOREM,
      dimensions: [
        { name: 'Física', hint: 'Cuerpo y salud', items: LOREM_SHORT },
        { name: 'Social / emocional', hint: 'Relaciones y emociones', items: LOREM_SHORT },
        { name: 'Mental', hint: 'Aprendizaje y crecimiento', items: LOREM_SHORT },
        { name: 'Espiritual', hint: 'Valores y propósito', items: LOREM_SHORT },
      ],
    },
  },
  project: {
    title: 'Proyecto personal',
    description:
      'Galería privada para Android para guardar imágenes, vídeos y GIF en el móvil, organizados con etiquetas (franquicia, personaje…), filtros y reglas automáticas. Todo se guarda en local: sin servidor, sin cuenta y sin aparecer en la galería del sistema. Incluye bloqueo con PIN y copias de seguridad cifradas.',
    button: 'Ver en GitHub',
    imageAlt: 'Imagen de',
  },
  certificates: {
    title: 'Certificados',
    intro: 'Formación y cursos que he completado. Pulsa en uno para verlo en grande.',
    altPrefix: 'Certificado',
    titles: [
      'V7 · Creación de videojuegos con Unity (avanzado, proyectos)',
      'V6 · Creación de videojuegos con Unity (intermedio)',
      'V5 · Creación de videojuegos con Unity (inicial)',
      'V4 · Creación de videojuegos con Unreal, Stencyl y Roblox',
      'V3 · Creación de videojuegos con Scratch (avanzado)',
      'GBL · Minecraft Exploration, Galaxy, arquitectura y Redstone Lab',
      'XIII Certamen Nacional de Lectura en Voz Alta',
    ],
  },
};

const ca: Dictionary = {
  meta: {
    title: 'Raúl | Portfolio',
    description: 'Portfolio del Raúl, desenvolupador web.',
  },
  nav: {
    about: 'sobre mi',
    cv: 'currículum',
    skills: 'habilitats',
    paradigm: 'paradigma',
    habits: '7 hàbits',
    project: 'projecte',
    certificates: 'certificats',
    language: 'Idioma',
  },
  hero: {
    hello: 'const salutacio = "Hola, món";',
    title: 'Sóc el Raúl,<br />desenvolupador web.',
    lead: 'Aprenc construint coses. Aquest és el meu portfolio.',
    cta: 'Veure currículum',
    photoAlt: 'Foto del Raúl',
  },
  about: {
    title: 'Sobre mi',
    paragraphs: [
      "Sóc una persona <strong>motivada i treballadora</strong>: m'agrada donar el millor de mi, ja sigui completant una tasca o resolent un problema. Gaudeixo <strong>ajudant els altres</strong>, aprenent coses noves i afrontant reptes per millorar una mica cada dia.",
      "Vaig estudiar <strong>Desenvolupament d'Aplicacions Web (DAW)</strong> a <strong>SA Palomera</strong>, on vaig construir una base sòlida en <strong>desenvolupament web, programació i resolució de problemes</strong>. També vaig cursar <strong>Desenvolupament de Videojocs</strong> en una acadèmia de programació, cosa que em va permetre explorar el meu interès per la programació, la creativitat i les tecnologies interactives.",
      "Tot va començar de petit amb <strong>Scratch</strong>: vaig descobrir que divertit és crear coses amb codi i entendre com encaixen les peces d'un programa. Des d'aleshores, programar s'ha convertit en una part important dels meus interessos i dels meus objectius professionals.",
      "Vinc d'una <strong>família de programadors i dissenyadors web</strong>: el meu germà, el meu cosí i el meu oncle treballen al sector. El seu exemple m'ha inspirat a continuar desenvolupant les meves habilitats i a construir una carrera en tecnologia i desenvolupament de programari.",
    ],
    closing:
      "Em considero una persona <strong>curiosa, adaptable i compromesa</strong>, sempre disposada a aprendre, assumir nous reptes i aportar a l'equip.",
  },
  cv: {
    title: 'Currículum',
    text: "El meu currículum en format Europass. Pots veure'l o descarregar-lo en PDF.",
    open: 'Obrir CV Europass',
    download: 'Descarregar PDF',
  },
  skills: {
    title: 'Habilitats',
    technical: '// tècniques',
    personal: '// personals',
    technicalItems: [
      { nombre: 'JavaScript' },
      { nombre: 'HTML' },
      { nombre: 'C#' },
      { nombre: 'Idiomes', detalle: 'Castellà · Català · Anglès' },
    ],
    personalItems: [
      { nombre: 'Treball intel·ligent', detalle: 'Organitzo i prioritzo per treballar millor, no només més.' },
      { nombre: 'Bona comunicació', detalle: "M'explico amb claredat i sé escoltar." },
      { nombre: 'Em motivo fàcilment', detalle: 'Un repte nou em dona energia per començar.' },
      { nombre: 'Atenció al detall', detalle: 'Reviso el que faig fins que queda bé.' },
    ],
  },
  paradigm: {
    title: 'Paradigma personal',
    intro: 'Els meus principis, ordenats en tres nivells: el de baix sosté el de dalt.',
    levels: [
      { etiqueta: 'cim', puntos: ['Sigues sempre puntual.'] },
      {
        etiqueta: 'creixement',
        puntos: ['Desenvolupa i enforteix les teves passions.', "Una bona actitud és la clau de l'èxit."],
      },
      {
        etiqueta: 'fonaments',
        puntos: [
          'Fes exercici, menja bé i cuida els qui consideres família.',
          'Treballant en equip, els somnis es compleixen.',
          'Viu i deixa viure.',
        ],
      },
    ],
  },
  habits: {
    title: '7 Hàbits',
    intro: 'Els hàbits de «Els 7 hàbits de la gent altament efectiva» (Stephen R. Covey), aplicats a la meva vida.',
    habitLabel: 'hàbit',
    proactive: {
      title: 'Sigues proactiu',
      subtitle: 'Un exemple de proactivitat a la meva vida',
      paragraphs: [LOREM, LOREM],
    },
    mission: {
      title: 'Comença amb una fi en ment',
      subtitle: 'La meva declaració de missió',
      text: LOREM,
      pdf: 'Veure declaració de missió (PDF)',
    },
    priorities: {
      title: 'Primer el primer',
      subtitle: 'Les meves prioritats: roques, pedres i sorra',
      intro: LOREM,
      levels: [
        { name: 'Roques', hint: 'El més important', items: LOREM_SHORT },
        { name: 'Pedres', hint: 'Important, però pot esperar', items: LOREM_SHORT },
        { name: 'Sorra', hint: 'Les coses petites que omplen els buits', items: LOREM_SHORT },
      ],
    },
    winWin: {
      title: 'Pensa en guanyar-guanyar',
      subtitle: 'Un exemple de guanyar-guanyar a la meva vida',
      me: 'Jo guanyo',
      other: 'Tu guanyes',
      paragraphs: [LOREM],
    },
    empathy: {
      title: 'Busca primer entendre, després ser entès',
      subtitle: 'Frases empàtiques que he rebut o dit',
      received: 'Rebuda',
      said: 'Dita per mi',
      phrases: LOREM_PHRASES,
    },
    synergy: {
      title: 'Sinergitza',
      subtitle: 'Un exemple de sinergia a la meva vida',
      paragraphs: [LOREM],
    },
    balance: {
      title: 'Esmola la serra',
      subtitle: 'El meu equilibri personal en les 4 dimensions',
      intro: LOREM,
      dimensions: [
        { name: 'Física', hint: 'Cos i salut', items: LOREM_SHORT },
        { name: 'Social / emocional', hint: 'Relacions i emocions', items: LOREM_SHORT },
        { name: 'Mental', hint: 'Aprenentatge i creixement', items: LOREM_SHORT },
        { name: 'Espiritual', hint: 'Valors i propòsit', items: LOREM_SHORT },
      ],
    },
  },
  project: {
    title: 'Projecte personal',
    description:
      'Galeria privada per a Android per guardar imatges, vídeos i GIF al mòbil, organitzats amb etiquetes (franquícia, personatge…), filtres i regles automàtiques. Tot es desa en local: sense servidor, sense compte i sense aparèixer a la galeria del sistema. Inclou bloqueig amb PIN i còpies de seguretat xifrades.',
    button: 'Veure a GitHub',
    imageAlt: 'Imatge de',
  },
  certificates: {
    title: 'Certificats',
    intro: "Formació i cursos que he completat. Fes clic en un per veure'l en gran.",
    altPrefix: 'Certificat',
    titles: [
      'V7 · Creació de videojocs amb Unity (avançat, projectes)',
      'V6 · Creació de videojocs amb Unity (intermedi)',
      'V5 · Creació de videojocs amb Unity (inicial)',
      'V4 · Creació de videojocs amb Unreal, Stencyl i Roblox',
      'V3 · Creació de videojocs amb Scratch (avançat)',
      'GBL · Minecraft Exploration, Galaxy, arquitectura i Redstone Lab',
      'XIII Certamen Nacional de Lectura en Veu Alta',
    ],
  },
};

export const ui: Record<Lang, Dictionary> = { en, es, ca };

/** Devuelve el idioma de la página actual (por defecto, inglés). */
export function getLang(currentLocale: string | undefined): Lang {
  return currentLocale && currentLocale in languages ? (currentLocale as Lang) : defaultLang;
}

/** Devuelve los textos del idioma indicado. */
export function useTranslations(lang: Lang): Dictionary {
  return ui[lang];
}
