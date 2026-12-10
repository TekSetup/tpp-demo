// Mock learning content. Videos and audio are simulated (no real media).

export const recipes = [
  { id: 'rec-1', title: 'Masa napolitana en casa', minutes: 12, level: 'Fácil', seed: 11, desc: 'Hidratación, reposo y cómo estirar sin rodillo para un borde aireado.' },
  { id: 'rec-2', title: 'Salsa de tomate en 10 minutos', minutes: 6, level: 'Fácil', seed: 12, desc: 'La salsa justa para tu pizza: tomate, sal, aceite y nada más.' },
  { id: 'rec-3', title: 'Pizza al taglio con harina integral', minutes: 15, level: 'Media', seed: 13, desc: 'Una masa jugosa para cortar en cuadrados y cargar de toppings.' },
  { id: 'rec-4', title: 'Cómo preparar masa sin gluten', minutes: 14, level: 'Media', seed: 14, desc: 'Mezcla de harinas y psyllium para una base que se sostiene.' },
  { id: 'rec-5', title: 'Pizza canaria con queso de cabra', minutes: 9, level: 'Fácil', seed: 15, desc: 'Queso de cabra, cebolla caramelizada y un toque de mojo verde.' },
];

export const courses = [
  { id: 'cur-1', title: 'Fundamentos de la masa', seed: 21, desc: 'De la harina a la masa perfecta, paso a paso.',
    lessons: [ { id: 'cur-1-1', title: 'Harinas y fuerza (W)', min: 8 }, { id: 'cur-1-2', title: 'Hidratación y amasado', min: 10 }, { id: 'cur-1-3', title: 'Fermentación y reposo', min: 12 } ] },
  { id: 'cur-2', title: 'Horno y cocción', seed: 22, desc: 'Controla temperatura y tiempos en horno de leña y eléctrico.',
    lessons: [ { id: 'cur-2-1', title: 'Horno de leña: preparar el fuego', min: 9 }, { id: 'cur-2-2', title: 'Horno eléctrico profesional', min: 7 } ] },
  { id: 'cur-3', title: 'Atención y servicio en pizzería', seed: 23, desc: 'Claves para sala, reparto y experiencia del cliente.',
    lessons: [ { id: 'cur-3-1', title: 'Cómo recibir al cliente', min: 6 }, { id: 'cur-3-2', title: 'Gestión de quejas', min: 8 }, { id: 'cur-3-3', title: 'Reparto sin errores', min: 7 } ] },
  { id: 'cur-4', title: 'Seguridad alimentaria básica', seed: 24, desc: 'Higiene, alérgenos y trazabilidad explicados fácil.',
    lessons: [ { id: 'cur-4-1', title: 'Higiene y manipulación', min: 10 }, { id: 'cur-4-2', title: 'Alérgenos y sin gluten', min: 9 } ] },
];

export const podcast = {
  name: 'TuttiPerLaPizza The Podcast',
  tagline: 'Conversaciones, cultura pizzera y las historias detrás de cada horno.',
  episodes: [
    // Real episodes (AI-produced from the scripts, in Spanish), in the order of the season. pod-0 is the client's preview.
    { id: 'pod-0', title: 'Avance del podcast', guest: 'Audio real', seconds: 27, src: 'assets/audio/podcast-piloto.mp3', desc: 'Un adelanto de cómo sonará el podcast de la comunidad.' },
    { id: 'pod-1', title: 'La pizza no es una sola: es un mundo', guest: 'Lucía y Marco abren la temporada', seconds: 355, src: 'assets/audio/ep01-la-pizza-es-un-mundo.m4a', desc: 'De Nápoles al mundo: historia, técnica y tradición.' },
    { id: 'pod-3', title: 'Masa madre: paciencia y carácter', guest: 'Marco presenta a Carmela, su masa madre', seconds: 332, src: 'assets/audio/ep02-masa-madre.m4a', desc: 'Cómo cuidar tu masa madre y por qué cambia el sabor.' },
    { id: 'pod-4', title: 'Pizza en las islas', guest: 'Marco vuelve de Canarias', seconds: 429, src: 'assets/audio/ep03-pizza-en-las-islas.m4a', desc: 'Producto local, turismo y comunidad pizzera isleña.' },
    { id: 'pod-5', title: 'Sin gluten, sin renunciar al sabor', guest: 'Pizza para todos', seconds: 279, src: 'assets/audio/ep04-sin-gluten.m4a', desc: 'Qué harinas funcionan y cómo evitar contaminación cruzada.' },
    { id: 'pod-6', title: 'Campeonatos de pizza: detrás del telón', guest: 'Marco, desde dentro de la competición', seconds: 333, src: 'assets/audio/ep05-campeonatos.m4a', desc: 'Cómo se juzga una pizza y qué se vive en un campeonato.' },
    { id: 'pod-2', title: 'Abrir una pizzería con poco presupuesto', guest: 'Marco cuenta sus errores y aciertos', seconds: 362, src: 'assets/audio/ep06-abrir-una-pizzeria.m4a', desc: 'Errores, aciertos y números reales de un primer año.' },
  ],
};
