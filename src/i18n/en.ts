import type es from "./es";

/**
 * Written for travelers, many of whom read English as a second language: short
 * sentences, no slang, and a word on whatever only a Peruvian would know. It
 * says the same as es.ts but is not a literal translation.
 */
const en: typeof es = {
  site: {
    lang: "en",
    ogLocale: "en_US",
    ogImage: "og-en.png",
    title: "Poray: follow trails and routes in Peru, even offline",
    description:
      "Follow routes made by people who know the way, or make your own. Poray works with no signal, on foot, by motorbike, car or 4x4. Sign up and try it first.",
  },
  header: {
    home: "Poray, home",
    sections: "Sections",
    links: [
      ["#como", "How it works"],
      ["#sin-senal", "No signal"],
      ["#planes", "Where to go"],
      ["#preguntas", "Questions"],
    ],
    cta: "Try it first",
    other: { short: "ES", label: "ES, leer esta página en español", hint: "¡Hola! Esta página también está en español.", go: "Leer en español", close: "Cerrar" },
  },
  hero: {
    title: "This way!",
    lead: "There's more to Peru than what's on the map. Follow routes made by people who know the way, and keep going even when your signal is gone.",
    try: "I want to try it",
    news: "Just tell me when it's out",
    screen: "Illustrated screen: a colorful little van follows the pink route to Moray",
  },
  problem: {
    title: "Wait, which way was it?",
    lead: "In Peru, many routes are passed around in chats, as loose pins and voice notes. Poray turns them into one link with the whole route.",
    today: "How people share a route today",
    chat: [
      { text: "How do I get to Huchuy Qosqo?", mine: true },
      { text: "Start here: -13.4271, -71.9700", mine: false },
      { text: "Then take the path down. Not the steep one, the other one", mine: false },
      { text: "Which other one?", mine: true },
      { text: "When you see the river, you're there. Just ask someone", mine: false },
    ],
    withPoray: "How you share it with Poray",
    map: "Map with the route from Taucca to Lamay marked from start to finish",
    route: "Taucca to Lamay via Huchuy Qosqo",
    facts: "An Inca site near Cusco. 13 km (8 mi) on foot, 1,379 m (4,524 ft) down",
  },
  steps: {
    title: "Make it, share it, follow it",
    create: {
      title: "Make it",
      text: "Go out and Poray draws your route as you move. Already know the way? Tap it on the map. Have GPX routes from another app? Bring them with you.",
      screen: "Illustrated screen for making a route by tapping points on the map",
    },
    share: {
      title: "Share it",
      text: "Send it on WhatsApp, as easily as a photo. It carries your name, and even friends without the app can take a look.",
      screen: "Illustrated screen for sharing the link to a route",
    },
    follow: {
      title: "Follow it",
      text: "Open the link, download the route and go. It's free, and you don't need an account. Left the route? Your phone tells you.",
      screen: "Illustrated screen that says you left the route and which way to go back",
    },
  },
  offline: {
    title: "No signal? Keep going.",
    lead: "Save the route before you leave. After that, Poray keeps guiding you, even with your phone in airplane mode.",
    features: [
      ["On foot", "Enjoy the view. If you wander off, Poray tells you and points you back to the route."],
      ["On the road", "It tells you each turn out loud. Missed one? It quickly finds you another way."],
      ["While you record", "Put your phone in your pocket and enjoy the trip. It records your route, even with the screen off."],
    ],
    recording: "Illustrated screen recording a walk, with the message: no signal, no problem",
    trail: "Illustrated screen: follow the trail, with the distance to go and the height profile",
  },
  modes: {
    title: "Travel your way",
    lead: "Tell Poray how you're traveling and it adapts to you.",
    foot: { title: "On foot", text: "Trails you only hear about from people who have walked them." },
    motorcycle: { title: "By motorbike", text: "Big letters and voice directions. Your hands stay on the bars." },
    car: { title: "By car", text: "It tells you where to turn. Missed it? No problem, it finds you another way." },
    offroad: { title: "By 4x4", text: "Dirt roads, shared by people who already got muddy on them." },
  },
  plans: {
    title: "Got a free day in Peru?",
    lead: "There's a lot to see beyond Machu Picchu. Someone already went and left the route ready for you.",
    summit: { title: "A mountain with a view", text: "For the photo everyone will ask you about." },
    lake: { title: "A hidden lake", text: "For the moment you say: why didn't I come sooner?" },
    town: { title: "A small town with great food", text: "For coming back happy and full." },
    go: "Count me in!",
  },
  signup: {
    title: "Be the first to try it",
    paragraphs: [
      "We're looking for people who love to go out and explore, on foot, by motorbike or any other way. Try Poray first and tell us honestly what's missing.",
      "Will you be in Peru from April 2027? Even better: you could try it on a real trip.",
    ],
    note: "Good to know: the app and its voice are in Spanish for now. English is coming later.",
    soonTitle: "Sign-ups open very soon",
    soon: "You'll be able to leave your email here to try Poray or get our news.",
  },
  form: {
    noscript: "To sign up here, turn on JavaScript. You can also write to us at",
    kind: "What would you like?",
    beta: ["I want to try it", "Use the app before everyone else"],
    news: ["Just the news", "We write when there's something good"],
    email: "Email",
    emailExample: "you@example.com",
    platform: "Your phone",
    choose: "Choose one",
    mode: "How you travel most",
    modes: { foot: "On foot", motorcycle: "By motorbike", car: "By car", offroad: "By 4x4", bicycle: "By bicycle" },
    noAnswer: "No answer",
    optional: "(optional)",
    region: "Where you'd use it",
    regionExample: "Cusco, Arequipa…",
    regionAutocomplete: "off",
    hasRoutes: "I know some great routes and I want to share them.",
    trap: "Leave this field empty",
    privacy: "Privacy Policy",
    notice: (controller) =>
      `${controller} will store your data for what you choose above. Fields marked * are required: we can't sign you up without them. To see, correct or delete your data, write to`,
    noticeMore: "Read more in our",
    done: "You're on the list!",
    again: "Sign up another email",
  },
  faq: {
    title: "Questions",
    questions: [
      [
        "What is Poray?",
        "It's an app from Peru for making routes, sharing them with a link and following them offline, on foot or on the road. And the name? It sounds like “por ahí”, Spanish for “that way”. You'll hear it a lot when you ask for directions in Peru.",
      ],
      [
        "Is the app in English?",
        "Not yet. The app and its voice directions are in Spanish for now. English is coming later.",
      ],
      [
        "Does it work without internet?",
        "Yes, that's why we made it. You download the route and its map before you leave. Then Poray guides you, alerts you and records with no signal at all.",
      ],
      [
        "How much does it cost?",
        "Making, sharing and following routes is free. So are voice directions and safety alerts. For free, you can keep up to 5 routes from other people at the same time. If you want more, after launch there will be a Plus plan to save without limits and download whole regions.",
      ],
      [
        "When does it come out?",
        "If all goes to plan, the first guests try it in April 2027 and it opens to everyone in June. Sign up and we'll let you know.",
      ],
      [
        "Where in Peru does it work?",
        "Our goal is the whole country, and we're opening area by area. The place you give us when you sign up helps us decide where to go next.",
      ],
      [
        "What if the trail has changed?",
        "Each route shows when someone last went there and what they said, so you leave with fresh information. After heavy rain, ask people in the area before you go.",
      ],
      [
        "Do I still need tickets or a guide?",
        "Poray shows you the way. Some places in Peru also ask for a ticket, a permit or a guide, so check before you go.",
      ],
      ["Which phones does it work on?", "Android and iPhone."],
    ],
  },
  footer: {
    label: "Legal and contact",
    privacy: "Privacy Policy",
    status: "Coming soon to your phone",
    made: "Made in Peru by people who love the road. Map data ©",
    contributors: "OpenStreetMap contributors",
    screens: "The screens are illustrations with sample routes, translated into English. The app is in Spanish for now and may look different.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "What data Poray asks for, what we use it for and how to ask us to delete it.",
    updated: "Last updated:",
    back: "Back to the form",
    original: "This is a translation of our policy in Spanish.",
    points: ({ name, address, email, databaseCountry, emailCountry }) => [
      ["Who is responsible", `${name}, located at ${address}, Peru, is responsible for the data you leave on poray.app. Contact: ${email}.`],
      ["What data we ask for", "For the beta, your email and whether you use Android or iPhone are required. How you travel most, where you would use the app and whether you have your own routes are optional. For news we only ask for your email. We also store the date and the text you accepted, so we can prove we had your permission. We count visits with Cloudflare Web Analytics, which uses no cookies and can't be used to identify you."],
      ["What we use it for", "To invite you to the beta, send you the right version, organize the tests and decide which regions to open next. Only if you agree separately, also to send you news and promotions. We make no automated decisions about you."],
      ["If you don't give us your data", "Without the required data we can't sign you up. If you don't want news, you can still join the beta."],
      ["Who receives it", `We don't sell your data. Google (Firebase) stores it on our behalf in ${databaseCountry}, so your data leaves Peru. We write to you from the mail server used by ${name}, in ${emailCountry}. The page is hosted on GitHub Pages and goes through Cloudflare. Both services see visitors' IP addresses in order to deliver the page and protect it. Messages you send to ${email} arrive at that same mail server. When you sign up, Cloudflare Turnstile checks that you are not a robot, and our server receives your email, your type of phone and the language of the page to send you a welcome message. It keeps your email only until the message is sent. After that it keeps an encrypted fingerprint for 30 days, so we don't write to you twice.`],
      ["Where and for how long", "It is kept in the data bank “Interesados en Poray” (people interested in Poray). Beta data is deleted six months after the beta ends. News data is deleted when you unsubscribe."],
      ["Your rights", `You can ask for information about your data, see it, correct it or delete it, object to its use and withdraw your permission, free of charge, by writing to ${email}. We answer within 8 working days for information, 20 for access, and 10 for correction, deletion or objection. If you are not satisfied, you can go to Peru's data protection authority, the Autoridad Nacional de Protección de Datos Personales.`],
      ["Minors", "The beta is for people aged 18 or older. If a minor signed up, write to us and we will delete their data."],
      ["Security", "We limit who can see the data and send it over a secure connection. If an incident affects you, we will tell you as the law requires."],
      ["Changes", "We will post any change here. If we want to use your data for something new, we will ask for your permission first."],
    ],
  },
};

export default en;
