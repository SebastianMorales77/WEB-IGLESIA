// ============================================================
//  MINISTERIOS  ·  zona interna
//  Por ministerio puedes editar:
//   equipo:       [{ nombre, rol }]
//   programacion: [{ fecha:'AAAA-MM-DD', hora, evento, turnos:[{ nombre, rol }] }]
//                 (las fechas pasadas se ocultan solas)
//   anuncios:     [{ fecha, texto }]
//   recursos:     [{ titulo, tipo:'pdf'|'video'|'audio'|'enlace', url }]
// ============================================================

// Número de WhatsApp con código de país, sin + ni espacios (Colombia = 57)
export const WHATSAPP = '573000000000'

export const MINISTERIOS = [
  {
    id: 'alabanza', nombre: 'Alabanza', icono: '♪', lider: 'Por asignar',
    texto: 'Guiamos a la iglesia a adorar a Cristo con corazón, música y verdad.',
    equipo: [
      { nombre: 'Daniel', rol: 'Director musical' },
      { nombre: 'Valeria', rol: 'Voz' },
      { nombre: 'Samuel', rol: 'Guitarra' },
      { nombre: 'Camila', rol: 'Piano' },
    ],
    programacion: [
      { fecha: '2026-12-06', hora: '9:30 a. m.', evento: 'Culto general', turnos: [{ nombre: 'Daniel', rol: 'Dirige' }, { nombre: 'Valeria', rol: 'Voz' }, { nombre: 'Samuel', rol: 'Guitarra' }] },
      { fecha: '2026-12-13', hora: '9:30 a. m.', evento: 'Culto general', turnos: [{ nombre: 'Camila', rol: 'Piano' }, { nombre: 'Valeria', rol: 'Dirige' }] },
      { fecha: '2026-12-24', hora: '6:00 p. m.', evento: 'Noche de Navidad', turnos: [{ nombre: 'Daniel', rol: 'Dirige' }, { nombre: 'Camila', rol: 'Piano' }, { nombre: 'Samuel', rol: 'Guitarra' }] },
    ],
    anuncios: [{ fecha: '1 dic', texto: 'Ensayo general los viernes a las 7:00 p. m. Lleguen 15 minutos antes.' }],
    recursos: [
      { titulo: 'Repertorio de diciembre', tipo: 'pdf', url: '' },
      { titulo: 'Lista de reproducción de ensayo', tipo: 'enlace', url: '' },
    ],
  },
  {
    id: 'protocolo', nombre: 'Protocolo', icono: '✦', lider: 'Por asignar',
    texto: 'Recibimos a cada persona con una sonrisa y el amor de Jesús desde la puerta.',
    equipo: [
      { nombre: 'Andrea', rol: 'Coordinadora' },
      { nombre: 'Juan', rol: 'Recepción' },
      { nombre: 'Sofía', rol: 'Ujier' },
    ],
    programacion: [
      { fecha: '2026-12-06', hora: '9:00 a. m.', evento: 'Culto general', turnos: [{ nombre: 'Andrea', rol: 'Puerta principal' }, { nombre: 'Juan', rol: 'Recepción' }] },
      { fecha: '2026-12-13', hora: '9:00 a. m.', evento: 'Culto general', turnos: [{ nombre: 'Sofía', rol: 'Ujier' }, { nombre: 'Juan', rol: 'Puerta principal' }] },
    ],
    anuncios: [],
    recursos: [{ titulo: 'Guía de bienvenida a visitantes', tipo: 'pdf', url: '' }],
  },
  {
    id: 'comunicaciones', nombre: 'Comunicaciones', icono: '◉', lider: 'Por asignar',
    texto: 'Sonido, luces, video y redes: ponemos la tecnología al servicio del Evangelio.',
    equipo: [
      { nombre: 'Mateo', rol: 'Sonido' },
      { nombre: 'Laura', rol: 'Redes sociales' },
      { nombre: 'Esteban', rol: 'Transmisión' },
    ],
    programacion: [
      { fecha: '2026-12-06', hora: '8:45 a. m.', evento: 'Culto general', turnos: [{ nombre: 'Mateo', rol: 'Sonido' }, { nombre: 'Esteban', rol: 'Transmisión' }] },
      { fecha: '2026-12-13', hora: '8:45 a. m.', evento: 'Culto general', turnos: [{ nombre: 'Laura', rol: 'Fotos y redes' }, { nombre: 'Mateo', rol: 'Sonido' }] },
    ],
    anuncios: [{ fecha: '28 nov', texto: 'Suban las fotos del culto al Drive antes del lunes.' }],
    recursos: [{ titulo: 'Calendario de publicaciones', tipo: 'enlace', url: '' }],
  },
  {
    id: 'intercesion', nombre: 'Intercesión', icono: '✚', lider: 'Por asignar',
    texto: 'Oramos por la iglesia, la ciudad y cada necesidad, de rodillas ante el Señor.',
    equipo: [], programacion: [], anuncios: [], recursos: [],
  },
  {
    id: 'ninos', nombre: 'Niños', icono: '☼', lider: 'Por asignar',
    texto: 'Enseñamos a los más pequeños a conocer y amar a Jesús.',
    equipo: [], programacion: [], anuncios: [], recursos: [],
  },
  {
    id: 'jovenes', nombre: 'Jóvenes', icono: '↑', lider: 'Por asignar',
    texto: 'Una generación que permanece en Cristo y no se avergüenza de Él.',
    equipo: [], programacion: [], anuncios: [], recursos: [],
  },
  {
    id: 'accion-social', nombre: 'Acción Social', icono: '♡', lider: 'Por asignar',
    texto: 'Servimos a los necesitados mostrando el amor práctico de Cristo.',
    equipo: [], programacion: [], anuncios: [], recursos: [],
  },
]
