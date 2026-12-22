// Configuración del sistema de reservas de Spau.
// Cambia aquí horarios, duraciones y precios: la página /reservar los lee de este archivo.

export const CONFIG = {
  timeZone: 'Europe/Madrid',
  // Horario por día de la semana (0 = domingo ... 6 = sábado). null = cerrado.
  hours: {
    0: ['09:00', '21:00'], 1: ['09:00', '21:00'], 2: ['09:00', '21:00'], 3: ['09:00', '21:00'],
    4: ['09:00', '21:00'], 5: ['09:00', '21:00'], 6: ['09:00', '21:00'],
  },
  // Días cerrados (YYYY-MM-DD). También se pueden bloquear desde /admin.
  closedDates: [],
  stepMinutes: 30,        // cada cuánto se ofrece una hora de inicio
  bufferMinutes: 15,      // descanso entre citas (limpieza de cabina)
  minNoticeHours: 3,      // antelación mínima para reservar online
  maxDaysAhead: 60,       // hasta cuántos días vista se puede reservar
  capacity: 1,            // citas a la vez (una cabina / una terapeuta)
  whatsapp: '34622577871',
};

// Nombres: [es, ca, en, fr]
export const CATEGORIES = {
  cuerpo: ['Cuerpo', 'Cos', 'Body', 'Corps'],
  rostro: ['Rostro', 'Rostre', 'Face', 'Visage'],
  cabello: ['Cabello', 'Cabell', 'Hair', 'Cheveux'],
  asesoramiento: ['Asesoramiento', 'Assessorament', 'Consultations', 'Conseils'],
};

const CONSULTAR = ['Consultar', 'Consultar', 'On request', 'Sur demande'  { id: 'estiramientos-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Estiramientos personalizados', 'Estiraments personalitzats', 'Personalised stretching', 'Étirements personnalisés'] },
  { id: 'diagnostico-45', cat: 'asesoramiento', min: 45, price: '30 €', name: ['Diagnóstico de piel y cabello con microcámara', 'Diagnòstic de pell i cabell amb microcàmera', 'Skin and hair micro-camera diagnosis', 'Diagnostic peau et cheveux par microcaméra'] },
  { id: 'dieta-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Dieta personalizada', 'Dieta personalitzada', 'Personalised diet plan', 'Régime personnalisé'] },
];
const PRESO = [' + presoterapia', ' + pressoteràpia', ' + pressotherapy', ' + pressothérapie'  { id: 'estiramientos-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Estiramientos personalizados', 'Estiraments personalitzats', 'Personalised stretching', 'Étirements personnalisés'] },
  { id: 'diagnostico-45', cat: 'asesoramiento', min: 45, price: '30 €', name: ['Diagnóstico de piel y cabello con microcámara', 'Diagnòstic de pell i cabell amb microcàmera', 'Skin and hair micro-camera diagnosis', 'Diagnostic peau et cheveux par microcaméra'] },
  { id: 'dieta-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Dieta personalizada', 'Dieta personalitzada', 'Personalised diet plan', 'Régime personnalisé'] },
];
const add = (a, b) => a.map((s, i) => s + b[i]);

const T_TERAP = ['Masaje terapéutico', 'Massatge terapèutic', 'Therapeutic massage', 'Massage thérapeutique'  { id: 'estiramientos-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Estiramientos personalizados', 'Estiraments personalitzats', 'Personalised stretching', 'Étirements personnalisés'] },
  { id: 'diagnostico-45', cat: 'asesoramiento', min: 45, price: '30 €', name: ['Diagnóstico de piel y cabello con microcámara', 'Diagnòstic de pell i cabell amb microcàmera', 'Skin and hair micro-camera diagnosis', 'Diagnostic peau et cheveux par microcaméra'] },
  { id: 'dieta-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Dieta personalizada', 'Dieta personalitzada', 'Personalised diet plan', 'Régime personnalisé'] },
];
const T_DETOX = ['Masaje detox', 'Massatge detox', 'Detox massage', 'Massage détox'  { id: 'estiramientos-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Estiramientos personalizados', 'Estiraments personalitzats', 'Personalised stretching', 'Étirements personnalisés'] },
  { id: 'diagnostico-45', cat: 'asesoramiento', min: 45, price: '30 €', name: ['Diagnóstico de piel y cabello con microcámara', 'Diagnòstic de pell i cabell amb microcàmera', 'Skin and hair micro-camera diagnosis', 'Diagnostic peau et cheveux par microcaméra'] },
  { id: 'dieta-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Dieta personalizada', 'Dieta personalitzada', 'Personalised diet plan', 'Régime personnalisé'] },
];
const T_PURIF = ['Ritual spa purificación', 'Ritual spa purificació', 'Purifying spa ritual', 'Rituel spa purification'  { id: 'estiramientos-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Estiramientos personalizados', 'Estiraments personalitzats', 'Personalised stretching', 'Étirements personnalisés'] },
  { id: 'diagnostico-45', cat: 'asesoramiento', min: 45, price: '30 €', name: ['Diagnóstico de piel y cabello con microcámara', 'Diagnòstic de pell i cabell amb microcàmera', 'Skin and hair micro-camera diagnosis', 'Diagnostic peau et cheveux par microcaméra'] },
  { id: 'dieta-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Dieta personalizada', 'Dieta personalitzada', 'Personalised diet plan', 'Régime personnalisé'] },
];
const T_PIERNAS = ['Ritual piernas ligeras', 'Ritual cames lleugeres', 'Light legs ritual', 'Rituel jambes légères'  { id: 'estiramientos-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Estiramientos personalizados', 'Estiraments personalitzats', 'Personalised stretching', 'Étirements personnalisés'] },
  { id: 'diagnostico-45', cat: 'asesoramiento', min: 45, price: '30 €', name: ['Diagnóstico de piel y cabello con microcámara', 'Diagnòstic de pell i cabell amb microcàmera', 'Skin and hair micro-camera diagnosis', 'Diagnostic peau et cheveux par microcaméra'] },
  { id: 'dieta-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Dieta personalizada', 'Dieta personalitzada', 'Personalised diet plan', 'Régime personnalisé'] },
];
const T_KUBO = ['Spa capilar con Kubo', 'Spa capil·lar amb Kubo', 'Kubo head spa', 'Spa capillaire Kubo'  { id: 'estiramientos-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Estiramientos personalizados', 'Estiraments personalitzats', 'Personalised stretching', 'Étirements personnalisés'] },
  { id: 'diagnostico-45', cat: 'asesoramiento', min: 45, price: '30 €', name: ['Diagnóstico de piel y cabello con microcámara', 'Diagnòstic de pell i cabell amb microcàmera', 'Skin and hair micro-camera diagnosis', 'Diagnostic peau et cheveux par microcaméra'] },
  { id: 'dieta-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Dieta personalizada', 'Dieta personalitzada', 'Personalised diet plan', 'Régime personnalisé'] },
];

export const SERVICES = [
  { id: 'terapeutico-60', cat: 'cuerpo', min: 60, price: '50 €', name: T_TERAP },
  { id: 'terapeutico-90', cat: 'cuerpo', min: 90, price: '70 €', name: T_TERAP },
  { id: 'detox-60', cat: 'cuerpo', min: 60, price: '55 €', name: T_DETOX },
  { id: 'detox-preso', cat: 'cuerpo', min: 85, price: '75 €', name: add(T_DETOX, PRESO) },
  { id: 'renovacion-60', cat: 'cuerpo', min: 60, price: '55 €', name: ['Masaje renovación', 'Massatge renovació', 'Renewal massage', 'Massage renouveau'] },
  { id: 'purificacion-90', cat: 'cuerpo', min: 90, price: '85 €', name: T_PURIF },
  { id: 'purificacion-preso', cat: 'cuerpo', min: 115, price: '105 €', name: add(T_PURIF, PRESO) },
  { id: 'piernas-60', cat: 'cuerpo', min: 60, price: '60 €', name: T_PIERNAS },
  { id: 'piernas-preso', cat: 'cuerpo', min: 85, price: '80 €', name: add(T_PIERNAS, PRESO) },
  { id: 'pedicura-60', cat: 'cuerpo', min: 60, price: '40 €', name: ['Pedicura spa', 'Pedicura spa', 'Spa pedicure', 'Pédicure spa'] },
  { id: 'depilacion', cat: 'cuerpo', min: 30, price: ['Según zonas', 'Segons zones', 'Depends on area', 'Selon les zones'], name: ['Depilación con cera', 'Depilació amb cera', 'Waxing', 'Épilation à la cire'] },
  { id: 'pareja-90', cat: 'cuerpo', min: 90, price: ['Precio especial', 'Preu especial', 'Special price', 'Prix spécial'], name: ['Masaje en pareja (para dos)', 'Massatge en parella (per a dos)', 'Couples massage (for two)', 'Massage en duo (pour deux)'] },
  { id: 'kobido-60', cat: 'rostro', min: 60, price: '45 €', name: ['Masaje Kobido', 'Massatge Kobido', 'Kobido massage', 'Massage Kobido'] },
  { id: 'facial-60', cat: 'rostro', min: 60, price: '55 €', name: ['Limpieza y cosmética facial holística', 'Neteja i cosmètica facial holística', 'Holistic facial cleanse', 'Soin du visage holistique'] },
  { id: 'kubo-60', cat: 'cabello', min: 60, price: '50 €', name: T_KUBO },
  { id: 'kubo-90', cat: 'cabello', min: 90, price: '75 €', name: add(T_KUBO, [' + masaje corporal', ' + massatge corporal', ' + body massage', ' + massage du corps']) },
  { id: 'barros-60', cat: 'cabello', min: 60, price: '55 €', name: ['Barros para el cuero cabelludo', 'Fangs per al cuir cabellut', 'Scalp clay treatment', 'Soin aux argiles du cuir chevelu'] },
  { id: 'anticaida', cat: 'cabello', min: 60, price: CONSULTAR, name: ['Tratamiento anticaída', 'Tractament anticaiguda', 'Hair loss treatment', 'Soin antichute'] },
  { id: 'coloracion', cat: 'cabello', min: 90, price: ['Según valoración', 'Segons valoració', 'After assessment', 'Selon évaluation'], name: ['Coloración vegetal del cabello', 'Coloració vegetal del cabell', 'Plant-based hair colouring', 'Coloration végétale'] },
  { id: 'estiramientos-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Estiramientos personalizados', 'Estiraments personalitzats', 'Personalised stretching', 'Étirements personnalisés'] },
  { id: 'diagnostico-45', cat: 'asesoramiento', min: 45, price: '30 €', name: ['Diagnóstico de piel y cabello con microcámara', 'Diagnòstic de pell i cabell amb microcàmera', 'Skin and hair micro-camera diagnosis', 'Diagnostic peau et cheveux par microcaméra'] },
  { id: 'dieta-45', cat: 'asesoramiento', min: 45, price: '35 €', name: ['Dieta personalizada', 'Dieta personalitzada', 'Personalised diet plan', 'Régime personnalisé'] },
];
