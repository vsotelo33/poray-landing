import type { PrivacyFacts } from "./privacy";

const es = {
  site: {
    lang: "es-PE",
    ogLocale: "es_PE",
    ogImage: "og.png",
    title: "Poray: crea, comparte y sigue rutas sin conexión",
    description:
      "Poray es la app peruana para crear rutas, compartirlas con un enlace y seguirlas sin señal, a pie, en moto, auto o 4x4. Regístrate y pruébala antes que nadie.",
  },
  header: {
    home: "Poray, inicio",
    sections: "Secciones",
    links: [
      ["#como", "Cómo funciona"],
      ["#sin-senal", "Sin señal"],
      ["#planes", "A dónde ir"],
      ["#preguntas", "Preguntas"],
    ],
    cta: "Quiero probarla",
    /** Link to the other language, written in that language. */
    other: { short: "EN", label: "EN, read this page in English", hint: "Hi! This page is also in English.", go: "Read it in English", close: "Close" },
  },
  hero: {
    title: "¡Por ahí es!",
    lead: "¿Te sabes un camino que no sale en los mapas? Guarda tu ruta en Poray, pásasela a tu gente y que la sigan completita, aunque se vaya la señal.",
    try: "Quiero probarla",
    news: "Solo avísame cuando salga",
    screen: "Pantalla ilustrada: un carrito chicha sigue la ruta rosada hasta Moray",
  },
  problem: {
    title: "¿Y por dónde era?",
    lead: "Muchas rutas del Perú circulan en chats, como puntos sueltos y audios. Poray las convierte en un solo enlace con el camino completo.",
    today: "Como se pasa hoy",
    chat: [
      { text: "¿Cómo bajo a Huchuy Qosqo?", mine: true },
      { text: "Empiezas acá: -13.4271, -71.9700", mine: false },
      { text: "De ahí sigues la bajada. La empinada no, la otra", mine: false },
      { text: "¿Cuál otra?", mine: true },
      { text: "Cuando veas el río ya estás. Por ahí preguntas", mine: false },
    ],
    withPoray: "Como se pasa con Poray",
    map: "Mapa con la ruta de Taucca a Lamay marcada de inicio a fin",
    route: "Taucca a Lamay por Huchuy Qosqo",
    facts: "13 km a pie, baja 1,379 m",
  },
  steps: {
    title: "Créala, pásala y síguela",
    create: {
      title: "Créala",
      text: "Sal a la ruta y Poray va dibujando tu camino. ¿Ya te lo sabes de memoria? Márcalo con el dedo en el mapa. Y si tienes rutas de otra app en GPX, tráelas.",
      screen: "Pantalla ilustrada para crear una ruta tocando puntos en el mapa",
    },
    share: {
      title: "Pásala",
      text: "Mándala por WhatsApp como quien manda un meme. Va con tu nombre, y hasta el que no tiene la app puede echarle un ojo.",
      screen: "Pantalla ilustrada para compartir el enlace de una ruta",
    },
    follow: {
      title: "Síguela",
      text: "Tu gente la descarga y arranca: gratis y sin crear cuenta. ¿Se salieron del camino? El celular les pasa la voz.",
      screen: "Pantalla ilustrada que avisa que saliste de la ruta y hacia dónde volver",
    },
  },
  offline: {
    title: "Se fue la señal. Tu ruta sigue.",
    lead: "Guarda la ruta antes de salir y olvídate de las rayitas. Aunque el celular esté en modo avión, Poray te sigue llevando.",
    features: [
      ["A pie", "Tú mira el paisaje. Si te distraes, Poray te avisa y te trae de vuelta a la ruta."],
      ["En vehículo", "Te habla en cada giro, en español. ¿Te pasaste? Al toque te busca por dónde seguir."],
      ["Mientras grabas", "Celular al bolsillo y a disfrutar. Tu recorrido se graba solito, hasta con la pantalla apagada."],
    ],
    recording: "Pantalla ilustrada de grabación a pie con el aviso: sin señal, no pasa nada",
    trail: "Pantalla ilustrada: sigue el sendero, con la distancia que falta y el perfil de altura",
  },
  modes: {
    title: "Sal como salgas",
    lead: "Dile a Poray cómo vas y él se acomoda a ti.",
    foot: { title: "A pie", text: "Por esos senderos que solo conoce el que ya fue." },
    motorcycle: { title: "En moto", text: "Letras grandes y voz. Tú, las manos en el timón." },
    car: { title: "En auto", text: "Te va diciendo dónde voltear. ¿Te pasaste? No pasa nada: te lleva por otro lado." },
    offroad: { title: "En 4x4", text: "Trochas contadas por quien ya se embarró en ellas." },
  },
  plans: {
    title: "¿Y este finde, a dónde?",
    lead: "Alguien ya fue y dejó la ruta lista. Tú solo pon las ganas.",
    summit: { title: "Un cerro con vistaza", text: "Para la foto que todos te van a pedir." },
    lake: { title: "Una laguna escondida", text: "Para llegar y decir: ¿por qué no vine antes?" },
    town: { title: "Un pueblito con sazón", text: "Para volver con la panza contenta." },
    go: "¡Yo me apunto!",
  },
  signup: {
    title: "Pruébala antes que nadie",
    paragraphs: [
      "Buscamos gente que salga a la ruta, a pie, en moto o en lo que sea, para estrenar Poray y decirnos sin roche qué le falta.",
      "¿Te sabes una ruta buenaza? Mejor todavía: queremos que las primeras lleven el nombre de quien las conoce.",
    ],
    note: "",
    soonTitle: "El registro abre muy pronto",
    soon: "Aquí podrás dejar tu correo para probar Poray o recibir novedades.",
  },
  form: {
    noscript: "Para registrarte desde aquí, activa JavaScript. También puedes escribirnos a",
    kind: "¿Qué quieres?",
    beta: ["Quiero probarla", "Usa la app antes que todos"],
    news: ["Solo novedades", "Te escribimos cuando haya algo bueno"],
    email: "Correo",
    emailExample: "tucorreo@ejemplo.com",
    platform: "Tu celular",
    choose: "Elige uno",
    mode: "Cómo sales más",
    modes: { foot: "A pie", motorcycle: "En moto", car: "En auto", offroad: "En 4x4", bicycle: "En bicicleta" },
    noAnswer: "Sin responder",
    optional: "(opcional)",
    region: "Tu región",
    regionExample: "Arequipa, Piura…",
    regionAutocomplete: "address-level1",
    hasRoutes: "Me sé unas buenas rutas y quiero compartirlas.",
    trap: "No llenes este campo",
    /** As written inside the beta consent, where it becomes a link. */
    privacy: "Política de privacidad",
    notice: (controller: string) =>
      `${controller} guardará tus datos para lo que elijas arriba. Los campos con * son obligatorios: sin ellos no podemos inscribirte. Puedes pedir ver, corregir o borrar tus datos en`,
    noticeMore: "Más detalles en la",
    done: "¡Ya estás en la lista!",
    again: "Registrar otro correo",
  },
  faq: {
    title: "Preguntas",
    questions: [
      [
        "¿Qué es Poray?",
        "Es una app peruana para crear rutas, compartirlas con un enlace y seguirlas sin conexión, a pie o en vehículo. ¿Y el nombre? Dilo rápido: «por ahí».",
      ],
      [
        "¿Funciona sin internet?",
        "Sí, para eso la hicimos. Descargas la ruta con su mapa antes de salir y te guía, te avisa y graba sin una sola rayita de señal.",
      ],
      [
        "¿Cuánto cuesta?",
        "Crear, compartir y seguir rutas es gratis. También la voz y los avisos de seguridad. Gratis puedes tener guardadas hasta 5 rutas de otras personas a la vez. Si quieres más, después del lanzamiento habrá un plan Plus para guardar sin límite y descargar regiones completas.",
      ],
      [
        "¿Cuándo sale?",
        "Los primeros invitados la prueban en abril de 2027, si todo va según el plan, y en junio sale para todos. Regístrate y te pasamos la voz.",
      ],
      [
        "¿En qué parte del Perú funciona?",
        "La meta es todo el Perú, y vamos abriendo por zonas. La región que pongas al registrarte nos ayuda a decidir por dónde seguir.",
      ],
      [
        "¿Y si el camino cambió?",
        "En cada ruta ves cuándo pasó alguien por última vez y qué contó, así sales con el dato fresco. Si llovió fuerte, pregunta en la zona antes de ir.",
      ],
      ["¿En qué celulares funciona?", "En Android y en iPhone."],
    ],
  },
  footer: {
    label: "Legal y contacto",
    privacy: "Política de privacidad",
    status: "Muy pronto en tu celular",
    made: "Hecho en Perú con mucha ruta encima. Mapas con datos de ©",
    contributors: "colaboradores de OpenStreetMap",
    screens: "Las pantallas son ilustraciones con rutas de ejemplo; la app puede verse distinta.",
  },
  privacy: {
    title: "Política de privacidad",
    description: "Qué datos pide Poray para la beta y las novedades, para qué los usa y cómo pedir que se borren.",
    updated: "Última actualización:",
    back: "Volver al formulario",
    original: "",
    points: ({ name, address, email, databaseCountry, emailCountry }: PrivacyFacts) => [
      ["Quién es el responsable", `${name}, con domicilio en ${address}, Perú, es responsable de los datos que dejas en poray.app. Contacto: ${email}.`],
      ["Qué datos pedimos", "Para la beta, tu correo y si usas Android o iPhone son obligatorios. Cómo sales más, tu región y si tienes rutas propias son opcionales. Para recibir novedades solo pedimos tu correo. También guardamos la fecha y el texto que aceptaste, para poder demostrar tu permiso. Contamos las visitas con Cloudflare Web Analytics, que no usa cookies ni sirve para identificarte."],
      ["Para qué los usamos", "Para invitarte a la beta, enviarte la versión correcta, organizar las pruebas y decidir en qué regiones seguir. Solo si lo aceptas aparte, también para enviarte novedades y promociones. No tomamos decisiones automáticas sobre ti."],
      ["Si no das tus datos", "Sin los obligatorios no podemos inscribirte. Si no quieres novedades, igual puedes entrar a la beta."],
      ["Quién los recibe", `No vendemos tus datos. Google (Firebase) los guarda por encargo nuestro en ${databaseCountry}, así que tus datos salen del Perú. Te escribimos desde el servidor de correo que usa ${name}, en ${emailCountry}. La página está alojada en GitHub Pages y pasa por Cloudflare. Ambos servicios ven la dirección IP de los visitantes para entregar la página y protegerla. Los mensajes que escribes a ${email} llegan a ese mismo servidor de correo. Al inscribirte, Cloudflare Turnstile comprueba que no eres un robot y nuestro servidor recibe tu correo, tu tipo de celular y el idioma de la página para enviarte la bienvenida. Guarda tu correo solo hasta enviarla. Después conserva una huella cifrada durante 30 días, para no escribirte dos veces.`],
      ["Dónde y cuánto tiempo", "Se guardan en el banco de datos «Interesados en Poray». Los de la beta se borran seis meses después de que termine. Los de novedades, cuando te das de baja."],
      ["Tus derechos", `Puedes pedir información, acceso, corrección o borrado de tus datos, oponerte a su uso y retirar tu permiso, gratis, escribiendo a ${email}. Respondemos en un máximo de 8 días hábiles a pedidos de información, 20 a los de acceso y 10 a los de corrección, borrado u oposición. Si no estás conforme, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.`],
      ["Menores de edad", "La beta es para personas de 18 años o más. Si un menor se inscribió, escríbenos y borraremos sus datos."],
      ["Seguridad", "Limitamos quién puede ver los datos y los enviamos por conexión segura. Si ocurre un incidente que te afecte, te avisaremos según la ley."],
      ["Cambios", "Publicaremos aquí cualquier cambio. Si queremos usar tus datos para algo nuevo, te pediremos permiso antes."],
    ],
  },
};

export default es;
