// ============================================================
//  CONTENIDO DE ESCUELAS  ·  aquí "subes" todo lo de las escuelas
//  Edita este archivo, guarda, haz commit y push. Listo.
//
//  Cómo agregar cosas:
//   - Anuncio  -> agrega un objeto en  anuncios: [ ... ]
//   - Clase    -> agrega un objeto en  clases:   [ ... ]
//                 tipo: 'video' | 'pdf' | 'audio' | 'enlace'
//                 url : link de YouTube, Google Drive, etc.
//                 (si url está vacío aparece "Próximamente")
//   - Actividad-> agrega un objeto en  actividades: [ ... ]  (id único dentro del módulo)
//   - Persona  -> agrega en  lideres / participantes
//   - Módulo   -> copia un bloque { id: ..., titulo: ... } completo (el id debe ser único)
// ============================================================

export const NIVELES = [
  {
    id: 'raices',
    numero: 1,
    nombre: 'Raíces',
    lema: 'Echamos raíces en Cristo.',
    descripcion: 'Para quienes empiezan su caminar con Jesús o quieren afirmar sus bases.',
    color: '#c8385c',
    modulos: [
      {
        id: 'r1-conociendo-a-jesus',
        titulo: 'Conociendo a Jesús',
        descripcion: 'Quién es Cristo, qué hizo por nosotros y qué significa seguirlo.',
        horario: 'Domingos · 9:00 a. m.',
        anuncios: [
          { autor: 'Líder Andrea', fecha: '2 oct', texto: 'Bienvenidos al primer módulo. Traigan su Biblia y una libreta.' },
        ],
        clases: [
          { titulo: 'Clase 1 · ¿Quién es Jesús?', tipo: 'video', url: '', fecha: '5 oct' },
          { titulo: 'Guía de estudio · Evangelio de Juan', tipo: 'pdf', url: '', fecha: '5 oct' },
        ],
        actividades: [
          { id: 'a1', titulo: 'Lee Juan 1 y escribe qué te llama la atención de Jesús', fecha: 'Entrega: 12 oct' },
          { id: 'a2', titulo: 'Comparte tu testimonio en 5 líneas', fecha: 'Entrega: 19 oct' },
        ],
        lideres: ['Andrea Gómez'],
        participantes: ['Participante 1', 'Participante 2'],
      },
      {
        id: 'r2-la-biblia',
        titulo: 'La Biblia',
        descripcion: 'Cómo leerla, entenderla y vivirla cada día.',
        horario: 'Domingos · 9:00 a. m.',
        anuncios: [{ autor: 'Líder Andrea', fecha: '9 oct', texto: 'Este módulo empieza el próximo domingo.' }],
        clases: [{ titulo: 'Clase 1 · Cómo leer la Biblia', tipo: 'video', url: '', fecha: '12 oct' }],
        actividades: [{ id: 'a1', titulo: 'Plan de lectura: 7 días en Salmos', fecha: 'Entrega: 26 oct' }],
        lideres: ['Andrea Gómez'],
        participantes: [],
      },
      {
        id: 'r3-la-oracion',
        titulo: 'La Oración',
        descripcion: 'Hablar con Dios: aprender a orar con fe y constancia.',
        horario: 'Domingos · 9:00 a. m.',
        anuncios: [],
        clases: [{ titulo: 'Clase 1 · Padre nuestro', tipo: 'audio', url: '', fecha: '' }],
        actividades: [{ id: 'a1', titulo: 'Un diario de oración de 5 días', fecha: '' }],
        lideres: ['Por asignar'],
        participantes: [],
      },
      {
        id: 'r4-iglesia-y-comunidad',
        titulo: 'Iglesia y Comunidad',
        descripcion: 'Por qué necesitamos al cuerpo de Cristo y cómo ser parte.',
        horario: 'Domingos · 9:00 a. m.',
        anuncios: [],
        clases: [],
        actividades: [],
        lideres: ['Por asignar'],
        participantes: [],
      },
    ],
  },
  {
    id: 'ramas',
    numero: 2,
    nombre: 'Ramas',
    lema: 'Permanecemos en Él y crecemos.',
    descripcion: 'Para quienes ya caminan con Jesús y quieren crecer, servir y dar fruto.',
    color: '#d98c3f',
    modulos: [
      {
        id: 'm1-discipulado',
        titulo: 'Discípulos',
        descripcion: 'Crece en la Palabra y aprende a vivir lo que crees.',
        horario: 'Miércoles · 7:00 p. m.',
        anuncios: [
          { autor: 'Líder Carolina', fecha: '30 sep', texto: 'Cambiamos de salón: esta semana nos vemos en el segundo piso.' },
        ],
        clases: [
          { titulo: 'Clase 1 · Permanecer en la Vid (Juan 15)', tipo: 'video', url: '', fecha: '1 oct' },
          { titulo: 'Guía de la semana', tipo: 'pdf', url: '', fecha: '1 oct' },
        ],
        actividades: [
          { id: 'a1', titulo: 'Memoriza Juan 15:5', fecha: 'Entrega: 8 oct' },
          { id: 'a2', titulo: 'Reflexión: ¿qué me impide permanecer en Cristo?', fecha: 'Entrega: 15 oct' },
        ],
        lideres: ['Carolina Ruiz'],
        participantes: ['Participante 1', 'Participante 2'],
      },
      {
        id: 'm2-identidad-en-cristo',
        titulo: 'Identidad en Cristo',
        descripcion: 'Quién eres en Jesús, más allá de lo que dicen el mundo y las redes.',
        horario: 'Miércoles · 7:00 p. m.',
        anuncios: [],
        clases: [{ titulo: 'Clase 1 · Hijos amados', tipo: 'video', url: '', fecha: '' }],
        actividades: [],
        lideres: ['Por asignar'],
        participantes: [],
      },
      {
        id: 'm3-oracion-y-ayuno',
        titulo: 'Oración y Ayuno',
        descripcion: 'Disciplinas espirituales para estar cerca de Dios.',
        horario: 'Miércoles · 7:00 p. m.',
        anuncios: [],
        clases: [],
        actividades: [],
        lideres: ['Por asignar'],
        participantes: [],
      },
      {
        id: 'm4-dones-y-servicio',
        titulo: 'Dones y Servicio',
        descripcion: 'Descubre tus dones y úsalos para bendecir a otros.',
        horario: 'Miércoles · 7:00 p. m.',
        anuncios: [],
        clases: [],
        actividades: [],
        lideres: ['Por asignar'],
        participantes: [],
      },
    ],
  },
  {
    id: 'fruto',
    numero: 3,
    nombre: 'Fruto',
    lema: 'Damos fruto que permanece.',
    descripcion: 'Formación para líderes y servidores que guían a otros hacia Cristo.',
    color: '#5aa9a0',
    modulos: [
      {
        id: 'f1-liderazgo-de-siervo',
        titulo: 'Liderazgo de Siervo',
        descripcion: 'Liderar como Jesús: con humildad, entrega y amor.',
        horario: 'Sábados · 4:00 p. m.',
        anuncios: [],
        clases: [{ titulo: 'Clase 1 · El lavatorio de pies', tipo: 'video', url: '', fecha: '' }],
        actividades: [],
        lideres: ['Por asignar'],
        participantes: [],
      },
      {
        id: 'f2-ensenar-la-palabra',
        titulo: 'Enseñar la Palabra',
        descripcion: 'Preparar y compartir mensajes y estudios bíblicos.',
        horario: 'Sábados · 4:00 p. m.',
        anuncios: [],
        clases: [],
        actividades: [],
        lideres: ['Por asignar'],
        participantes: [],
      },
      {
        id: 'f3-evangelismo-y-mision',
        titulo: 'Evangelismo y Misión',
        descripcion: 'Compartir a Cristo con valentía y naturalidad.',
        horario: 'Sábados · 4:00 p. m.',
        anuncios: [],
        clases: [],
        actividades: [],
        lideres: ['Por asignar'],
        participantes: [],
      },
      {
        id: 'f4-pastoreo-de-grupos',
        titulo: 'Pastoreo de Grupos',
        descripcion: 'Cuidar, acompañar y multiplicar grupos pequeños.',
        horario: 'Sábados · 4:00 p. m.',
        anuncios: [],
        clases: [],
        actividades: [],
        lideres: ['Por asignar'],
        participantes: [],
      },
    ],
  },
]
