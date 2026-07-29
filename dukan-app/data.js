// ============================================================
//  Datos de las 4 fases de la dieta Dukan
//  Fuente: método Dukan (Pierre Dukan). Información divulgativa,
//  no sustituye el consejo de un profesional sanitario.
// ============================================================

const FASES = [
  {
    id: 'ataque',
    numero: 1,
    nombre: 'Ataque',
    lema: 'Proteínas puras (PP)',
    color: '#e63946',
    icono: '⚡',
    duracion: '1 a 7 días (según el peso a perder)',
    objetivo:
      'Arranque rápido de la pérdida de peso comiendo únicamente proteínas ' +
      'puras. Provoca una pérdida visible en pocos días que motiva a seguir.',
    reglas: [
      '68 alimentos ricos en proteínas permitidos, a voluntad.',
      '1,5 cucharadas de salvado de avena al día (obligatorio).',
      'Beber al menos 1,5 litros de agua al día.',
      '20 minutos de caminata diaria.',
      'Cocinar sin grasas: plancha, horno, hervido o vapor.',
    ],
    permitidos: [
      'Carnes magras: ternera, buey, caballo, conejo',
      'Aves sin piel: pollo, pavo, codorniz',
      'Jamón de pavo/pollo y jamón cocido desgrasado',
      'Pescado (todo, incluido azul): merluza, atún, salmón, sardina',
      'Marisco y crustáceos: gambas, mejillones, pulpo, calamar',
      'Huevos (moderar yemas: 3-4 por semana)',
      'Lácteos desnatados 0%: yogur, queso fresco, leche',
      'Proteína vegetal texturizada / tofu (moderado)',
      'Salvado de avena (1,5 cucharadas obligatorias)',
    ],
    prohibidos: [
      'Todo tipo de verduras y hortalizas',
      'Frutas de cualquier clase',
      'Pan, pasta, arroz, patata y féculas',
      'Legumbres',
      'Azúcar y dulces',
      'Aceites y grasas de cocción (usar antiadherente)',
      'Carnes grasas: cerdo, cordero, ternera grasa',
      'Alcohol',
    ],
  },
  {
    id: 'crucero',
    numero: 2,
    nombre: 'Crucero',
    lema: 'Proteínas + Verduras (PP / PV alternos)',
    color: '#2a9d8f',
    icono: '🥗',
    duracion: 'Aprox. 3 días por cada kilo que se desea perder',
    objetivo:
      'Alcanzar el peso objetivo (“peso justo”) alternando días de solo ' +
      'proteínas con días de proteínas más verduras.',
    reglas: [
      'Alternar días PP (solo proteínas) y días PV (proteínas + verduras).',
      'Ritmos habituales: 1/1, 2/2 o 5/5 según indicación.',
      '2 cucharadas de salvado de avena al día.',
      'Beber al menos 1,5 litros de agua al día.',
      '30 minutos de caminata diaria.',
    ],
    permitidos: [
      'Todos los alimentos proteicos de la fase Ataque',
      'Verduras de hoja: lechuga, espinaca, acelga, endibia',
      'Tomate, pepino, pimiento, rábano',
      'Judías verdes, espárragos, apio, hinojo',
      'Berenjena, calabacín, col, coliflor, brócoli',
      'Champiñones y setas',
      'Zanahoria y remolacha (con moderación)',
      'Cebolla y ajo (como condimento)',
    ],
    prohibidos: [
      'Verduras feculentas: patata, boniato, maíz, guisantes',
      'Legumbres (lentejas, garbanzos, alubias)',
      'Aguacate',
      'Frutas (aún no permitidas)',
      'Pan, pasta, arroz y cereales',
      'Azúcar, dulces y grasas',
      'Alcohol',
    ],
  },
  {
    id: 'consolidacion',
    numero: 3,
    nombre: 'Consolidación',
    lema: 'Reintroducción progresiva',
    color: '#e9a020',
    icono: '🍎',
    duracion: '10 días por cada kilo perdido en las fases anteriores',
    objetivo:
      'Evitar el efecto rebote reintroduciendo poco a poco alimentos y ' +
      'estabilizando el organismo en el nuevo peso.',
    reglas: [
      '1 fruta al día (excepto plátano, uva, cereza e higo).',
      '2 rebanadas de pan integral al día.',
      '40 g de queso curado al día.',
      '1-2 raciones de féculas por semana.',
      '1 día de proteínas puras fijo a la semana (normalmente jueves).',
      '2 comidas de celebración por semana (no consecutivas).',
      '2,5 cucharadas de salvado de avena al día.',
    ],
    permitidos: [
      'Todo lo de Ataque y Crucero (verduras sin límite)',
      '1 fruta diaria (manzana, pera, kiwi, cítricos, fresas…)',
      '2 rebanadas de pan integral al día',
      '40 g de queso curado al día',
      'Féculas 1-2 veces/semana: pasta, arroz, patata, legumbre',
      'Cordero, jamón y cerdo magro (con moderación)',
      '2 “comidas de gala” semanales (entrante, plato, postre y copa)',
    ],
    prohibidos: [
      'Plátano, uva, cereza e higo (frutas muy azucaradas)',
      'Repetir postres/féculas fuera de lo pautado',
      'Saltarse el día de proteína pura semanal',
      'Encadenar las dos comidas de celebración',
      'Exceso de azúcar y bollería',
    ],
  },
  {
    id: 'estabilizacion',
    numero: 4,
    nombre: 'Estabilización',
    lema: 'Reglas para toda la vida',
    color: '#457b9d',
    icono: '♾️',
    duracion: 'Permanente (de por vida)',
    objetivo:
      'Mantener el peso alcanzado para siempre mediante tres reglas simples ' +
      'y sostenibles en el tiempo.',
    reglas: [
      'Jueves de proteínas puras: 1 día fijo a la semana de solo proteínas.',
      '3 cucharadas de salvado de avena al día.',
      'Renunciar al ascensor: subir escaleras y caminar 20 min/día.',
      'Alimentación libre y equilibrada el resto de la semana.',
    ],
    permitidos: [
      'Alimentación variada y equilibrada sin prohibiciones estrictas',
      'Toda la lista de las fases anteriores',
      'Caprichos ocasionales con sentido común',
    ],
    prohibidos: [
      'Saltarse el día semanal de proteínas puras',
      'Abandonar el salvado de avena diario',
      'Volver a hábitos sedentarios',
    ],
  },
];
