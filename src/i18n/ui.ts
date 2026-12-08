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

// Datos de contacto (iguales en todos los idiomas).
export const contact = {
  email: '21raulyyo@gmail.com',
  github: 'https://github.com/ElRubio21091',
  githubLabel: 'github.com/ElRubio21091',
};

// Hábito 5 (empathy.phrases) → kind: 'received' (frase que me dijeron) o 'said' (frase que dije yo).

const en = {
  meta: {
    title: 'Raúl | Portfolio',
    description: "Raúl's portfolio, web developer.",
  },
  nav: {
    about: 'about me',
    cv: 'resume',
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
    cta: 'View resume',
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
    title: 'Resume',
    text: 'My resume in Europass format. You can view it or download it as a PDF.',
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
      paragraphs: [
        'During my internship I am usually asked to fix bugs on client websites or to add features to a program we are developing. One of those websites, Delite, used <strong>very outdated methods and code</strong> to generate PDFs. Seeing the situation, my boss told me that since it worked, I should <strong>leave it as it was</strong>.',
        'But I knew it would <strong>cause problems very soon</strong>, so I decided to <strong>migrate to a different library and rebuild the whole PDF generation system</strong>. Thanks to that, we now use this system on <strong>all of our client websites</strong>.',
      ],
    },
    mission: {
      title: 'Begin with the end in mind',
      subtitle: 'My mission statement',
      text: 'I want to be someone <strong>people can trust</strong> and feel comfortable around; someone you can tell your fears and quirks to and who, instead of pointing at you and judging you, treats you with <strong>warmth and understanding</strong>. I also want to be <strong>a role model</strong> for my future children and for the people who know me, so that they learn to treat the world with <strong>respect and with joy</strong> for the things we value in this life, always seeking to live well together. To do this, I commit to <strong>listening, understanding, treating everyone with respect</strong> and <strong>offering a smile</strong> to anyone who needs one.',
    },
    priorities: {
      title: 'First things first',
      subtitle: 'My priorities: rocks, pebbles and sand',
      intro: 'If you fill a jar with sand first, the rocks no longer fit; if you <strong>start with the rocks</strong>, everything else finds its place. This is how I order what matters in my life.',
      levels: [
        {
          name: 'Rocks',
          hint: 'What matters most',
          items: ['Education', 'Respect', 'Health', 'Family', 'Friendships', 'Studies', 'Security'],
        },
        {
          name: 'Pebbles',
          hint: 'Important, but they can wait',
          items: ['Sport', 'Contacts', 'Personal projects', 'Hobbies'],
        },
        {
          name: 'Sand',
          hint: 'Small things that fill the gaps',
          items: [
            'Comfy pyjamas and a comfy bed',
            'A glass of milk or a coffee in the morning, with the occasional croissant',
            'Video games, series and franchises I am passionate about',
            'Funny videos and pictures that make me smile (memes)',
          ],
        },
      ],
    },
    winWin: {
      title: 'Think win-win',
      subtitle: 'An example of a win-win situation in my life',
      me: 'I win',
      other: 'You win',
      paragraphs: [
        'Very fun or interesting games often come out that my brother and I both want to play, but they are very expensive. So we usually agree to <strong>split the cost</strong> and use Steam Families so that we can both play them for <strong>half the price</strong>. If we really like the game and want to play it together, we then buy it for the other Steam account too.',
      ],
    },
    empathy: {
      title: 'Seek first to understand, then to be understood',
      subtitle: 'Empathetic phrases I have received or said',
      received: 'Received',
      said: 'Said by me',
      phrases: [
        { text: 'Weaknesses are often <strong>strengths shown in the wrong places</strong>.', kind: 'received' },
        { text: 'You are not weird for having different tastes, <strong>just be yourself</strong>.', kind: 'said' },
        { text: 'Thank you for listening to me and coming; <strong>just having you here</strong> already makes me feel better.', kind: 'received' },
        { text: 'I would never hate you for what happened; <strong>what matters is that you are okay</strong>.', kind: 'said' },
      ],
    },
    synergy: {
      title: 'Synergize',
      subtitle: 'An example of synergy in my life',
      paragraphs: [
        'There are many examples of synergy, but my favourite will always be when my great friend Ian did not know what content to upload to YouTube and I suggested Umamusume, a franchise I love and one of my favourite games. I committed to helping him with the videos: <strong>he gained content for his channel</strong> and a game he ended up enjoying, and <strong>I got to talk more about Umamusume</strong> and help him with his videos, which I really enjoy. In short, <strong>combining my knowledge with his charisma as a YouTuber</strong> makes really good content.',
      ],
    },
    balance: {
      title: 'Sharpen the saw',
      subtitle: 'My personal balance across the 4 dimensions',
      intro: 'To give my best, I need to <strong>look after myself in every area</strong>, not just one. These are the things I do in each dimension to stay balanced.',
      dimensions: [
        {
          name: 'Physical',
          hint: 'Body and health',
          items: [
            'Always getting my 8 hours of sleep',
            'Eating a piece of fruit every day',
            'Going to the gym',
            'Playing basketball or simply going out for a walk',
          ],
        },
        {
          name: 'Social / emotional',
          hint: 'Relationships and feelings',
          items: [
            'Talking and laughing with my friends, whether with jokes or memes',
            'Playing chess with my family',
            'I am <strong>very emotionally stable</strong>: my friends joke that the only thing I worry about is not getting a character in a game, and they are partly right',
            'I am very clear about what I want, what I need and what really matters, and I am <strong>very grateful</strong> for how lucky I am',
          ],
        },
        {
          name: 'Mental',
          hint: 'Learning and growth',
          items: ['Working', 'Learning new things (drawing, chess…)', 'Programming my own projects'],
        },
        {
          name: 'Spiritual',
          hint: 'Values and purpose',
          items: ['Bringing joy to the people around me', 'Listening to the music I like'],
        },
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
      paragraphs: [
        'En las prácticas normalmente me encargan arreglar errores de webs de clientes o añadir funcionalidades a un programa que estamos desarrollando. En una de esas webs, Delite, se usaban <strong>métodos y código muy anticuados</strong> para generar los PDF. Al ver la situación, mi jefe me dijo que, como funcionaba, <strong>lo dejara como estaba</strong>.',
        'Pero yo sabía que eso <strong>traería problemas muy pronto</strong>, así que decidí <strong>migrar a otra librería y rehacer por completo el sistema de generación de PDF</strong>. Gracias a eso, ahora usamos ese sistema en <strong>todas las webs de clientes</strong>.',
      ],
    },
    mission: {
      title: 'Empieza con un fin en mente',
      subtitle: 'Mi declaración de misión',
      text: 'Quiero ser alguien de quien la gente <strong>pueda fiarse</strong> y con quien se sienta cómoda; alguien a quien puedas contarle tus miedos y tus rarezas y que, en vez de señalarte y mirarte mal, te trate con <strong>cercanía y comprensión</strong>. También quiero ser <strong>un ejemplo a seguir</strong> para mis futuros hijos y para quienes me conocen, para que sepan tratar el mundo con <strong>respeto y alegría</strong> hacia las cosas que apreciamos de esta vida y busquen siempre la convivencia. Para ello, me comprometo a <strong>escuchar, a entender, a tratar a todo el mundo con respeto</strong> y a <strong>regalar una sonrisa</strong> a quien la necesite.',
    },
    priorities: {
      title: 'Primero lo primero',
      subtitle: 'Mis prioridades: rocas, piedras y arena',
      intro: 'Si llenas un bote primero de arena, las rocas ya no caben; si <strong>empiezas por las rocas</strong>, todo lo demás encuentra su hueco. Así ordeno lo que importa en mi vida.',
      levels: [
        {
          name: 'Rocas',
          hint: 'Lo más importante',
          items: ['Educación', 'Respeto', 'Salud', 'Familia', 'Amistades', 'Estudios', 'Seguridad'],
        },
        {
          name: 'Piedras',
          hint: 'Importante, pero puede esperar',
          items: ['Deporte', 'Contactos', 'Proyectos personales', 'Hobbies'],
        },
        {
          name: 'Arena',
          hint: 'Lo pequeño que rellena los huecos',
          items: [
            'Un pijama y una cama cómodos',
            'El vaso de leche o café por las mañanas, con algún croissant de vez en cuando',
            'Videojuegos, series o franquicias que me apasionan',
            'Vídeos e imágenes graciosas que me sacan una sonrisa (memes)',
          ],
        },
      ],
    },
    winWin: {
      title: 'Piensa en ganar-ganar',
      subtitle: 'Un ejemplo de ganar-ganar en mi vida',
      me: 'Yo gano',
      other: 'Tú ganas',
      paragraphs: [
        'Muchas veces salen juegos muy divertidos o interesantes que mi hermano y yo queremos jugar, pero son muy caros. Por eso solemos acordar <strong>pagarlos a medias</strong> y aprovechar Steam Familia para que los dos podamos jugarlos por <strong>la mitad de precio</strong>. Si el juego nos gusta mucho y queremos jugarlo juntos, después lo compramos también para la otra cuenta de Steam.',
      ],
    },
    empathy: {
      title: 'Busca primero entender, luego ser entendido',
      subtitle: 'Frases empáticas que he recibido o dicho',
      received: 'Recibida',
      said: 'Dicha por mí',
      phrases: [
        { text: 'Las debilidades suelen ser <strong>fortalezas mostradas en lugares incorrectos</strong>.', kind: 'received' },
        { text: 'No eres raro por tener gustos diferentes, <strong>solo sé tú mismo</strong>.', kind: 'said' },
        { text: 'Gracias por escucharme y venir; <strong>el simple hecho de que estés aquí</strong> ya me hace sentir mejor.', kind: 'received' },
        { text: 'Nunca te odiaría por lo que ha pasado; <strong>lo importante es que estés bien</strong>.', kind: 'said' },
      ],
    },
    synergy: {
      title: 'Sinergiza',
      subtitle: 'Un ejemplo de sinergia en mi vida',
      paragraphs: [
        'Hay muchos ejemplos de sinergia, pero mi favorito siempre será cuando mi gran amigo Ian no sabía qué contenido subir a YouTube y le aconsejé subir Umamusume, una franquicia que adoro y uno de mis juegos favoritos. Me comprometí a ayudarle con los vídeos: <strong>él ganó contenido para su canal</strong> y un juego que le acabó gustando, y <strong>yo gané poder hablar más de Umamusume</strong> y ayudarle con sus vídeos, algo que disfruto mucho. En resumen, <strong>juntando mis conocimientos y su carisma como youtuber</strong> sale contenido muy bueno.',
      ],
    },
    balance: {
      title: 'Afila la sierra',
      subtitle: 'Mi equilibrio personal en las 4 dimensiones',
      intro: 'Para dar lo mejor de mí necesito <strong>cuidarme en todas las áreas</strong>, no solo en una. Estas son las cosas que hago en cada dimensión para mantener el equilibrio.',
      dimensions: [
        {
          name: 'Física',
          hint: 'Cuerpo y salud',
          items: [
            'Dormir siempre mis 8 horas',
            'Comer una pieza de fruta al día',
            'Ir al gimnasio',
            'Jugar a baloncesto o simplemente salir a dar una vuelta',
          ],
        },
        {
          name: 'Social / emocional',
          hint: 'Relaciones y emociones',
          items: [
            'Hablar y reír con mis amigos, ya sea con chistes o memes',
            'Jugar al ajedrez con mi familia',
            'Soy <strong>muy estable emocionalmente</strong>: mis amigos bromean con que lo único que me preocupa es que no me salga un personaje en un juego, y en parte tienen razón',
            'Tengo muy claro lo que quiero, lo que necesito y lo que de verdad importa, y estoy <strong>muy agradecido</strong> por lo afortunado que soy',
          ],
        },
        {
          name: 'Mental',
          hint: 'Aprendizaje y crecimiento',
          items: ['Trabajar', 'Aprender cosas nuevas (dibujar, ajedrez…)', 'Programar mis propios proyectos'],
        },
        {
          name: 'Espiritual',
          hint: 'Valores y propósito',
          items: ['Alegrar a quienes me rodean', 'Escuchar la música que me gusta'],
        },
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
      paragraphs: [
        'A les pràctiques normalment m\'encarreguen arreglar errors de webs de clients o afegir funcionalitats a un programa que estem desenvolupant. En una d\'aquestes webs, Delite, s\'utilitzaven <strong>mètodes i codi molt antiquats</strong> per generar els PDF. En veure la situació, el meu cap em va dir que, com que funcionava, <strong>ho deixés com estava</strong>.',
        'Però jo sabia que això <strong>portaria problemes molt aviat</strong>, així que vaig decidir <strong>migrar a una altra llibreria i refer del tot el sistema de generació de PDF</strong>. Gràcies a això, ara fem servir aquest sistema a <strong>totes les webs de clients</strong>.',
      ],
    },
    mission: {
      title: 'Comença amb una fi en ment',
      subtitle: 'La meva declaració de missió',
      text: 'Vull ser algú de qui la gent <strong>es pugui refiar</strong> i amb qui se senti còmoda; algú a qui puguis explicar les teves pors i les teves rareses i que, en lloc d\'assenyalar-te i mirar-te malament, et tracti amb <strong>proximitat i comprensió</strong>. També vull ser <strong>un exemple a seguir</strong> per als meus futurs fills i per a qui em coneix, perquè sàpiguen tractar el món amb <strong>respecte i alegria</strong> cap a les coses que apreciem d\'aquesta vida i busquin sempre la convivència. Per això, em comprometo a <strong>escoltar, a entendre, a tractar tothom amb respecte</strong> i a <strong>regalar un somriure</strong> a qui el necessiti.',
    },
    priorities: {
      title: 'Primer el primer',
      subtitle: 'Les meves prioritats: roques, pedres i sorra',
      intro: 'Si omples un pot primer de sorra, les roques ja no hi caben; si <strong>comences per les roques</strong>, tota la resta troba el seu lloc. Així ordeno el que importa a la meva vida.',
      levels: [
        {
          name: 'Roques',
          hint: 'El més important',
          items: ['Educació', 'Respecte', 'Salut', 'Família', 'Amistats', 'Estudis', 'Seguretat'],
        },
        {
          name: 'Pedres',
          hint: 'Important, però pot esperar',
          items: ['Esport', 'Contactes', 'Projectes personals', 'Hobbies'],
        },
        {
          name: 'Sorra',
          hint: 'Les coses petites que omplen els buits',
          items: [
            'Un pijama i un llit còmodes',
            'El got de llet o el cafè del matí, amb algun croissant de tant en tant',
            'Videojocs, sèries o franquícies que m\'apassionen',
            'Vídeos i imatges divertides que em treuen un somriure (memes)',
          ],
        },
      ],
    },
    winWin: {
      title: 'Pensa en guanyar-guanyar',
      subtitle: 'Un exemple de guanyar-guanyar a la meva vida',
      me: 'Jo guanyo',
      other: 'Tu guanyes',
      paragraphs: [
        'Sovint surten jocs molt divertits o interessants que el meu germà i jo volem jugar, però són molt cars. Per això acostumem a acordar <strong>pagar-los a mitges</strong> i aprofitar Steam Família perquè tots dos els puguem jugar per <strong>la meitat de preu</strong>. Si el joc ens agrada molt i volem jugar-hi junts, després el comprem també per a l\'altre compte de Steam.',
      ],
    },
    empathy: {
      title: 'Busca primer entendre, després ser entès',
      subtitle: 'Frases empàtiques que he rebut o dit',
      received: 'Rebuda',
      said: 'Dita per mi',
      phrases: [
        { text: 'Les debilitats solen ser <strong>fortaleses mostrades en llocs equivocats</strong>.', kind: 'received' },
        { text: 'No ets estrany per tenir gustos diferents, <strong>només sigues tu mateix</strong>.', kind: 'said' },
        { text: 'Gràcies per escoltar-me i venir; <strong>el simple fet que siguis aquí</strong> ja em fa sentir millor.', kind: 'received' },
        { text: 'Mai no t\'odiaria pel que ha passat; <strong>el que importa és que estiguis bé</strong>.', kind: 'said' },
      ],
    },
    synergy: {
      title: 'Sinergitza',
      subtitle: 'Un exemple de sinergia a la meva vida',
      paragraphs: [
        'Hi ha molts exemples de sinergia, però el meu preferit sempre serà quan el meu gran amic Ian no sabia quin contingut pujar a YouTube i li vaig aconsellar pujar Umamusume, una franquícia que adoro i un dels meus jocs preferits. Em vaig comprometre a ajudar-lo amb els vídeos: <strong>ell va guanyar contingut per al seu canal</strong> i un joc que li va acabar agradant, i <strong>jo vaig guanyar poder parlar més</strong> d\'Umamusume i ajudar-lo amb els seus vídeos, cosa que gaudeixo molt. En resum, <strong>ajuntant els meus coneixements i el seu carisma com a youtuber</strong> surt un contingut molt bo.',
      ],
    },
    balance: {
      title: 'Esmola la serra',
      subtitle: 'El meu equilibri personal en les 4 dimensions',
      intro: 'Per donar el millor de mi necessito <strong>cuidar-me en totes les àrees</strong>, no només en una. Aquestes són les coses que faig en cada dimensió per mantenir l\'equilibri.',
      dimensions: [
        {
          name: 'Física',
          hint: 'Cos i salut',
          items: [
            'Dormir sempre les meves 8 hores',
            'Menjar una peça de fruita al dia',
            'Anar al gimnàs',
            'Jugar a bàsquet o simplement sortir a fer un volt',
          ],
        },
        {
          name: 'Social / emocional',
          hint: 'Relacions i emocions',
          items: [
            'Parlar i riure amb els meus amics, ja sigui amb acudits o memes',
            'Jugar als escacs amb la meva família',
            'Soc <strong>molt estable emocionalment</strong>: els meus amics fan broma que l\'única cosa que em preocupa és que no em surti un personatge en un joc, i en part tenen raó',
            'Tinc molt clar el que vull, el que necessito i el que importa de debò, i estic <strong>molt agraït</strong> de la sort que tinc',
          ],
        },
        {
          name: 'Mental',
          hint: 'Aprenentatge i creixement',
          items: ['Treballar', 'Aprendre coses noves (dibuixar, escacs…)', 'Programar els meus propis projectes'],
        },
        {
          name: 'Espiritual',
          hint: 'Valors i propòsit',
          items: ['Alegrar els qui m\'envolten', 'Escoltar la música que m\'agrada'],
        },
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
