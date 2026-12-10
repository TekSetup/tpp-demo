// TPP Business preview (a future stage, NOT part of Stage 1): a sample pizzería dashboard and a
// supplier catalog. All figures, suppliers and prices are fictitious. Spanish source; translations
// of product copy live in js/i18n/content-<lang>.js under `products`, keyed by id.

export const categories = ['ovens', 'packaging', 'ingredients', 'vending', 'equipment'];
export const catIcon = { ovens: 'flame', packaging: 'package', ingredients: 'wheat', vending: 'store', equipment: 'wrench' };

// price in euros without VAT, per `unit`; moq = minimum order in units; lead = delivery days.
export const products = [
  { id: 'p-1', cat: 'ovens', origin: 'italy', warehouse: 'madrid', price: 6900, unit: 'unit', moq: 1, lead: 21, supplier: 'Forni Vesuvio',
    name: 'Horno de leña napolitano Ø 120 cm',
    desc: 'Cúpula de ladrillo refractario y suelo de biscotto. Alcanza 485 °C y cuece una pizza en 90 segundos.',
    specs: ['Capacidad: 6 pizzas de 30 cm', 'Temperatura máxima: 485 °C', 'Peso: 1.800 kg', 'Montaje incluido en la península'] },
  { id: 'p-2', cat: 'ovens', origin: 'china', warehouse: 'barcelona', price: 2450, unit: 'unit', moq: 1, lead: 10, supplier: 'TPP Import',
    name: 'Horno eléctrico de 2 cámaras',
    desc: 'Dos cámaras independientes con piedra refractaria. Ideal para locales sin salida de humos.',
    specs: ['Capacidad: 2 × 4 pizzas de 30 cm', 'Hasta 500 °C', 'Trifásico 400 V, 12 kW', 'Certificación CE'] },
  { id: 'p-3', cat: 'ovens', origin: 'china', warehouse: 'madrid', price: 4800, unit: 'unit', moq: 1, lead: 14, supplier: 'TPP Import',
    name: 'Horno de gas con base giratoria',
    desc: 'La base gira sola para una cocción uniforme sin mover la pizza con la pala.',
    specs: ['Capacidad: 5 pizzas de 30 cm', 'Gas natural o propano', 'Consumo: 3,2 kg/h', 'Certificación CE'] },
  { id: 'p-4', cat: 'packaging', origin: 'china', warehouse: 'tenerife', price: 0.22, unit: 'unit', moq: 500, lead: 12, supplier: 'TPP Import',
    name: 'Caja de pizza kraft 33 cm',
    desc: 'Cartón microcanal con ventilación lateral y tu logo impreso a una tinta.',
    specs: ['Medida: 33 × 33 × 4 cm', 'Logo personalizado desde 2.000 unidades', 'Cartón reciclado', 'Se entrega plegada'] },
  { id: 'p-5', cat: 'packaging', origin: 'latam', warehouse: 'madrid', price: 0.48, unit: 'unit', moq: 300, lead: 20, supplier: 'TPP Import',
    name: 'Caja compostable de caña de azúcar 40 cm',
    desc: 'Hecha con bagazo de caña. Aguanta la humedad sin plásticos ni cartón plastificado.',
    specs: ['Medida: 40 × 40 × 4,5 cm', 'Compostable en 90 días', 'Sin plásticos', 'Apta para recalentar en horno'] },
  { id: 'p-6', cat: 'ingredients', origin: 'italy', warehouse: 'madrid', price: 32, unit: 'sack', moq: 10, lead: 3, supplier: 'Molino Partenope',
    name: 'Harina tipo 00 para pizza napolitana',
    desc: 'Harina de fuerza media para fermentaciones de 24 a 48 horas. Masa elástica y cornicione aireado.',
    specs: ['Saco de 25 kg', 'Fuerza: W 280–300', 'Proteína: 12,5 %', 'Consumo preferente: 12 meses'] },
  { id: 'p-7', cat: 'ingredients', origin: 'italy', warehouse: 'barcelona', price: 39, unit: 'box', moq: 5, lead: 3, supplier: 'Campania Pomodori',
    name: 'Tomate pelado San Marzano DOP',
    desc: 'Tomate del Agro Sarnese-Nocerino, pelado y envasado en su jugo.',
    specs: ['Caja de 6 latas de 2,5 kg', 'Denominación de origen protegida', 'Sin conservantes', 'Cosecha 2026'] },
  { id: 'p-8', cat: 'vending', origin: 'china', warehouse: 'madrid', price: 18500, unit: 'unit', moq: 1, lead: 30, supplier: 'TPP Import',
    name: 'Máquina vending de pizza 24 h',
    desc: 'Amasa, añade los ingredientes y hornea una pizza en 3 minutos. Para estaciones, campus y hoteles.',
    specs: ['Capacidad: 100 pizzas por carga', 'Horno de infrarrojos integrado', 'Pago con tarjeta, móvil y efectivo', 'Control de ventas y stock en remoto'] },
  { id: 'p-9', cat: 'equipment', origin: 'china', warehouse: 'barcelona', price: 1290, unit: 'unit', moq: 1, lead: 7, supplier: 'TPP Import',
    name: 'Amasadora de espiral 20 kg',
    desc: 'Espiral y cuba de acero inoxidable, con dos velocidades y temporizador.',
    specs: ['Capacidad de masa: 20 kg', 'Dos velocidades', 'Monofásica 230 V', 'Certificación CE'] },
  { id: 'p-10', cat: 'equipment', origin: 'china', warehouse: 'tenerife', price: 24, unit: 'unit', moq: 2, lead: 5, supplier: 'TPP Import',
    name: 'Pala perforada de aluminio 33 cm',
    desc: 'Las perforaciones sueltan el exceso de harina antes de hornear. Ligera y con mango largo.',
    specs: ['Pala de 33 cm', 'Mango de 150 cm', 'Aluminio anodizado', 'Peso: 900 g'] },
];

// Sample dashboard for one venue from data/places.js. delta = % change vs the previous week.
export const dashboard = {
  placeId: 1,
  weeks: [620, 710, 680, 790, 840, 910, 975, 1240],
  kpis: [
    { id: 'views', icon: 'eye', value: 1240, delta: 27 },
    { id: 'favs', icon: 'heart', value: 86, delta: 12 },
    { id: 'reviews', icon: 'message', value: 12, delta: 20 },
    { id: 'rating', icon: 'star', value: 4.7, delta: 0 },
    { id: 'referrals', icon: 'sparkle', value: 5, delta: 25 },
    { id: 'redeemed', icon: 'gift', value: 31, delta: 9 },
  ],
  promos: [true, true, false],   // on/off state of the sample promotions in s.biz.pz.promos
};
