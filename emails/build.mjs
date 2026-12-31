/**
 * Builds the welcome emails: `node emails/build.mjs`.
 *
 * Tables, inline styles and text only: no images, so nothing gets blocked. The
 * wordmark and the van are drawn with colored cells.
 *
 * Gmail's dark mode inverts every color it finds, even in a dark design, except
 * gradients. So for Gmail alone (`u + .body`):
 * - each background is also a one-color gradient, which stays as it is;
 * - text goes through three layers whose blend modes end in the same color
 *   whether Gmail inverts them or not (see `ink` and `glow`).
 * Both live in <style>: an app that drops it gets the plain inversion, which is
 * readable, and never half of the trick.
 *
 * {{celular}} is the only placeholder, for the beta. The backend fills it from
 * its own fixed values: "tu Android", "tu iPhone" or "tu celular" in Spanish, and
 * "your Android", "your iPhone" or "your phone" in English.
 */
import { readFileSync, writeFileSync } from "node:fs";

const INK = "#0b0b10";
const PINK = "#ff1f8f";
const ORANGE = "#ff6a00";
const YELLOW = "#ffe600";
const GREEN = "#2bff5a";
const GREY = "#c9c9d2";

const DISPLAY = "font-family:Shrikhand,'Avenir Next','Arial Black',Roboto,Arial,sans-serif;font-weight:900;font-style:italic;";
const BODY = "font-family:Figtree,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
const CONTACT = "privacidad@poray.app";

const LOCALES = {
  es: {
    lang: "es-PE",
    stepsTitle: "Así de fácil va a ser:",
    steps: ["1. Créala", "Sal a la ruta y Poray va dibujando tu camino.", "2. Pásala", "Mándala por WhatsApp como quien manda un meme.", "3. Síguela", "Tu gente la sigue, aunque se vaya la señal."],
    how: "Ver cómo funciona",
    howPlain: "Mira cómo funciona",
    home: "https://poray.app/",
    goodbye: "¡Por ahí es!",
    team: "El equipo de Poray",
    country: "Perú",
    privacy: "Política de privacidad",
    privacyUrl: "https://poray.app/privacidad/",
    write: (subject) => `Escríbenos a ${CONTACT} con el asunto «${subject}».`,
    mails: {
      beta: {
        subject: "¡Ya estás en la lista! 🎉",
        preheader: "Apenas abramos las pruebas, te pasamos la voz.",
        title: "¡Ya estás en la lista!",
        lead: "Qué bueno que te animaste. Ya estás en la fila para probar Poray antes que casi todo el mundo.",
        text: "Todavía le estamos ajustando las tuercas. Apenas abramos las pruebas, te escribimos a este correo con todo lo que necesitas para tenerla en {{celular}}.",
        askTitle: "Mientras tanto, una tarea",
        ask: "Piensa en esa ruta que siempre te piden y que nunca sabes explicar. Esa va a ser la primera que guardes.",
        why: "Te escribimos porque dejaste tu correo en poray.app para probar la app.",
        leave: "¿No fuiste tú o cambiaste de idea? Avísanos y te borramos de la lista.",
        leaveLink: "Quiero salir de la lista",
        leaveSubject: "Quiero salir de la lista",
      },
      news: {
        subject: "¡Listo! Te pasamos la voz 📣",
        preheader: "Te escribimos cuando haya algo bueno que contar.",
        title: "¡Te pasamos la voz!",
        lead: "Ya eres de los primeros en enterarte de lo que se viene con Poray.",
        text: "Nada de llenarte la bandeja: te escribimos solo cuando haya algo bueno que contar, como el día en que ya la puedas descargar.",
        askTitle: "¿Y si la pruebas antes?",
        ask: "Buscamos gente que salga a la ruta y nos diga sin roche qué le falta a la app. Si te animas, regístrate en poray.app y elige «Quiero probarla».",
        why: "Te escribimos porque pediste novedades de Poray en poray.app.",
        leave: "¿Ya no quieres recibirlas? Avísanos y listo.",
        leaveLink: "Darme de baja",
        leaveSubject: "Darme de baja",
      },
    },
  },
  // Not a literal translation: short sentences for travelers who read English as a second language.
  en: {
    lang: "en",
    stepsTitle: "Here's how easy it will be:",
    steps: ["1. Make it", "Go out and Poray draws your route as you move.", "2. Share it", "Send it on WhatsApp, as easily as a photo.", "3. Follow it", "Your friends follow it, even with no signal."],
    how: "See how it works",
    howPlain: "See how it works",
    home: "https://poray.app/en/",
    goodbye: "This way!",
    team: "The Poray team",
    country: "Peru",
    privacy: "Privacy Policy",
    privacyUrl: "https://poray.app/en/privacy/",
    write: (subject) => `Write to ${CONTACT} with the subject “${subject}”.`,
    mails: {
      beta: {
        subject: "You're on the list! 🎉",
        preheader: "We'll let you know as soon as testing opens.",
        title: "You're on the list!",
        lead: "We're so glad you're in. You'll be one of the first people to try Poray.",
        text: "We're still putting on the final touches. As soon as testing opens, we'll write to this email with everything you need to get Poray on {{celular}}. The app is in Spanish for now, and English is coming later.",
        askTitle: "Until then, dream a little",
        ask: "Which place in Peru do you want to see that isn't on everyone's list? That could be the first route you follow.",
        why: "You're getting this email because you signed up at poray.app to try the app.",
        leave: "Wasn't it you, or did you change your mind? Tell us and we'll take you off the list.",
        leaveLink: "Take me off the list",
        leaveSubject: "Take me off the list",
      },
      news: {
        subject: "Done! We'll keep you posted 📣",
        preheader: "We'll write when there's something good to share.",
        title: "We'll keep you posted!",
        lead: "You'll be one of the first to hear what's new with Poray.",
        text: "We won't fill your inbox. We'll only write when there's something good to share, like the day you can download the app.",
        askTitle: "Want to try it before that?",
        ask: "We're looking for people who love to explore and will tell us honestly what's missing. If that's you, sign up at poray.app/en and choose “I want to try it”.",
        why: "You're getting this email because you asked for Poray news at poray.app.",
        leave: "Don't want our news anymore? Just tell us.",
        leaveLink: "Unsubscribe",
        leaveSubject: "Unsubscribe",
      },
    },
  },
};

const STEP_COLORS = [GREEN, YELLOW, ORANGE];
const stepsOf = ({ steps }) => STEP_COLORS.map((color, index) => [color, steps[index * 2], steps[index * 2 + 1]]);

const table = (attributes, content) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${attributes && ` ${attributes}`}>${content}</table>`;

/** Every background color in use gets a class with its gradient. */
const backgrounds = new Map();
const classFor = (color) => {
  if (!backgrounds.has(color)) backgrounds.set(color, `b${backgrounds.size}`);
  return backgrounds.get(color);
};
const fill = (color, style = "", name = "") =>
  `class="${[classFor(color), name].filter(Boolean).join(" ")}" bgcolor="${color}" style="background-color:${color};${style}"`;

/** Text of any color over the dark background. */
const glow = (color, content) =>
  `<div class="glow ${classFor(color)}"><div class="tint"><div class="text" style="color:${color};">${content}</div></div></div>`;

/** Dark text over a bright background. */
const ink = (content) =>
  `<div class="ink"><div class="flip"><div class="text" style="color:${INK};">${content}</div></div></div>`;

const mix = (from, to, share) =>
  `#${[1, 3, 5]
    .map((at) => {
      const [a, b] = [from, to].map((color) => parseInt(color.slice(at, at + 2), 16));
      return Math.round(a + (b - a) * share)
        .toString(16)
        .padStart(2, "0");
    })
    .join("")}`;

/** The wordmark, one pixel per row: gap, fill, gap... It fades from yellow to pink like the logo. */
const logo = JSON.parse(readFileSync(new URL("logo.json", import.meta.url), "utf8"));
const SHADES = 18;
const wordmark = logo.rows
  .map((runs, row) => {
    const share = Math.round((row / logo.rows.length) * SHADES) / SHADES;
    const color = share < 0.5 ? mix(YELLOW, ORANGE, Math.max(0, (share - 0.12) / 0.38)) : mix(ORANGE, PINK, Math.min(1, (share - 0.5) / 0.35));
    const rest = logo.width - runs.reduce((sum, run) => sum + run, 0);
    const cells = [...runs.map((run, index) => [run, index % 2]), [rest, 0]]
      .filter(([run]) => run > 0)
      .map(([run, on]) => `<td width="${run}"${on ? ` class="${classFor(color)}" bgcolor="${color}"` : ""}></td>`);
    return `<table width="${logo.width}" cellpadding="0" cellspacing="0" border="0"><tr height="1">${cells.join("")}</tr></table>`;
  })
  .join("");

/** Concentric poster frames, outermost color first. */
const rings = (colors, content) =>
  colors.reduceRight(
    (inner, color, index) => {
      const radius = 34 - index * 7;
      const last = index === colors.length - 1;
      return table(
        "",
        `<tr><td ${fill(color, `padding:3px;border-radius:${radius}px;`)}>${table(
          "",
          `<tr><td align="center" ${fill(INK, `padding:${last ? 0 : 4}px;border-radius:${radius - 3}px;`)}>${inner}</td></tr>`,
        )}</td></tr>`,
      );
    },
    content,
  );

const gap = (height) => `<tr><td height="${height}" style="height:${height}px;font-size:0;line-height:0;"></td></tr>`;
const road = [PINK, ORANGE, YELLOW]
  .map((color) => `<tr><td height="5" ${fill(color, "height:5px;font-size:0;line-height:0;")}></td></tr>${gap(4)}`)
  .join("");

/**
 * The van: rows of [width, color, radius] cells, 112 px wide in all. No color
 * means a gap. Mail apps without rounded corners just show it more square.
 */
const GLASS = "#241b4a";
const WHITE = "#ffffff";
const VAN = [
  [9, [[20], [24, GREEN, "4px 4px 0 0"], [3], [18, PINK, "4px 4px 0 0"], [3], [22, ORANGE, "4px 4px 0 0"], [22]]],
  [3, [[12], [88, WHITE], [12]]],
  [3, [[112]]],
  [7, [[104, YELLOW, "12px 14px 0 0"], [8]]],
  [18, [[7, YELLOW], [21, GLASS, "4px"], [5, YELLOW], [21, GLASS, "4px"], [5, YELLOW], [14, ORANGE], [5, YELLOW], [22, GLASS, "4px 10px 4px 4px"], [4, YELLOW], [8]]],
  [5, [[107, YELLOW, "0 5px 0 0"], [5]]],
  [4, [[112, PINK, "0 6px 0 0"]]],
  [4, [[8, PINK], [90, YELLOW], [8, PINK], [6, WHITE]]],
  [5, [[112, PINK]]],
  [10, [[14, PINK], [3], [18, GREEN, "9px 9px 0 0"], [3], [36, PINK], [3], [18, GREEN, "9px 9px 0 0"], [3], [14, PINK, "0 0 6px 0"]]],
  [9, [[17], [18, GREEN, "0 0 9px 9px"], [42], [18, GREEN, "0 0 9px 9px"], [17]]],
];
const van = VAN.map(
  ([height, cells]) =>
    `<table role="presentation" width="112" cellpadding="0" cellspacing="0" border="0" style="width:112px;"><tr>${cells
      .map(([width, color, radius]) => {
        const size = `width:${width}px;height:${height}px;padding:0;font-size:0;line-height:0;${radius ? `border-radius:${radius};` : ""}`;
        return `<td width="${width}" height="${height}" ${color ? fill(color, size) : `style="${size}"`}></td>`;
      })
      .join("")}</tr></table>`,
).join("");

const button = (label, url) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td ${fill(PINK, "border-radius:10px;padding:0 5px 5px 0;")}><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td ${fill(YELLOW, "border-radius:8px;")}>${ink(`<a href="${url}" style="display:inline-block;padding:15px 26px;${BODY}font-size:18px;line-height:22px;font-weight:bold;color:inherit;text-decoration:none;">${label}</a>`)}</td>
</tr></table></td></tr></table>`;

const link = (label, url) => `<a href="${url}" style="color:inherit;text-decoration:underline;">${label}</a>`;

const body = (mail, t) => table(
  fill(INK),
  `<tr><td align="center" style="padding:20px 10px 32px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">

<tr><td>
${rings(
  [PINK, GREEN, YELLOW, ORANGE],
  `<!--[if mso]><p style="margin:26px 0;${DISPLAY}font-size:72px;color:${YELLOW};">Poray</p><![endif]--><!--[if !mso]><!-->
<table role="img" aria-label="Poray" class="mark" width="${logo.width}" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:30px 0 26px;font-size:0;line-height:0;">${wordmark}</td></tr></table>
<!--<![endif]-->`,
)}
</td></tr>

<tr><td align="right" style="padding:18px 34px 0;">${van}</td></tr>
<tr><td>${table("", road)}</td></tr>

<tr><td class="pad" style="padding:30px 34px 0;">
${glow(YELLOW, `<h1 class="title" style="margin:0;${DISPLAY}font-size:42px;line-height:48px;color:inherit;">${mail.title}</h1>`)}
${glow("#ffffff", `<p style="margin:0;padding-top:18px;${BODY}font-size:20px;line-height:30px;font-weight:bold;">${mail.lead}</p>
<p style="margin:0;padding-top:14px;${BODY}font-size:18px;line-height:28px;">${mail.text}</p>`)}
${glow(GREEN, `<p style="margin:0;padding-top:26px;${BODY}font-size:18px;line-height:28px;font-weight:bold;">${t.stepsTitle}</p>`)}
</td></tr>

<tr><td style="padding:14px 0 0;">
${table(
  "",
  stepsOf(t).map(
    ([color, title, text]) => `<tr><td ${fill(color, "padding:18px 34px 20px;", "pad")}>
${ink(`<p style="margin:0;${DISPLAY}font-size:27px;line-height:34px;">${title}</p>
<p style="margin:0;padding-top:4px;${BODY}font-size:17px;line-height:25px;font-weight:bold;">${text}</p>`)}
</td></tr>${gap(5)}`,
  ).join("\n") +
    `<tr><td ${fill(PINK, "padding:28px 34px 30px;", "pad")}>
${ink(`<p style="margin:0;${DISPLAY}font-size:29px;line-height:36px;">${mail.askTitle}</p>
<p style="margin:0;padding-top:8px;${BODY}font-size:18px;line-height:27px;font-weight:bold;">${mail.ask}</p>`)}
</td></tr>`,
)}
</td></tr>

<tr><td class="pad" style="padding:32px 34px 0;">${button(t.how, `${t.home}#como`)}
${glow(GREEN, `<p style="margin:0;padding-top:26px;${DISPLAY}font-size:26px;line-height:32px;">${t.goodbye}</p>`)}
${glow("#ffffff", `<p style="margin:0;padding-top:2px;${BODY}font-size:17px;line-height:26px;">${t.team}</p>`)}
</td></tr>

<tr><td class="pad" style="padding:34px 34px 0;">
${table("", `<tr><td height="2" ${fill("#43434f", "height:2px;font-size:0;line-height:0;")}></td></tr>`)}
${glow(GREY, `<p style="margin:0;padding-top:20px;${BODY}font-size:14px;line-height:22px;">
${mail.why} ${mail.leave} ${link(mail.leaveLink, `mailto:${CONTACT}?subject=${encodeURIComponent(mail.leaveSubject)}`)}.</p>
<p style="margin:0;padding-top:12px;${BODY}font-size:14px;line-height:22px;">
LINK FAST S.A., Calle Rey de Bahamonde 116, Santiago de Surco, Lima, ${t.country}.
${link(t.privacy, t.privacyUrl)}</p>`)}
</td></tr>

</table>
</td></tr>`,
);

const html = (mail, t) => {
  // Built first: it is what registers the colors.
  const content = body(mail, t);
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${mail.subject}</title>
<style>
.mark tr { height: 1px; }
.mark td { font-size: 0; line-height: 0; padding: 0; }
@media (max-width: 480px) {
  .pad { padding-left: 22px !important; padding-right: 22px !important; }
  .title { font-size: 33px !important; line-height: 39px !important; }
}
</style>
<style>
${[...backgrounds].map(([color, name]) => `u + .body .${name} { background-image: linear-gradient(${color}, ${color}); }`).join("\n")}
u + .body .glow { mix-blend-mode: screen; }
u + .body .ink { background-image: linear-gradient(#ffffff, #ffffff); mix-blend-mode: multiply; }
u + .body .tint { background: #000000; mix-blend-mode: multiply; }
u + .body .flip { background: #000000; mix-blend-mode: difference; }
u + .body .text { background: #000000; color: #ffffff !important; mix-blend-mode: difference; }
</style>
<style>
@font-face { font-family: Shrikhand; font-style: italic; font-weight: 100 900; src: url("https://poray.app/fonts/shrikhand.woff2") format("woff2"); }
</style>
</head>
<body class="body" style="margin:0;padding:0;background-color:${INK};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;">${mail.preheader}</div>
${content}
</body>
</html>
`;
};

const plain = (mail, t) => `${mail.title.toUpperCase()}

${mail.lead}

${mail.text}

${t.stepsTitle}
${stepsOf(t).map(([, title, text]) => `${title}: ${text}`).join("\n")}

${mail.askTitle.toUpperCase()}
${mail.ask}

${t.howPlain}: ${t.home}#como

${t.goodbye}
${t.team}

--
${mail.why} ${mail.leave}
${t.write(mail.leaveSubject)}
LINK FAST S.A., Calle Rey de Bahamonde 116, Santiago de Surco, Lima, ${t.country}.
${t.privacy}: ${t.privacyUrl}
`;

const subjects = {};
for (const [language, t] of Object.entries(LOCALES)) {
  subjects[language] = {};
  for (const [kind, mail] of Object.entries(t.mails)) {
    const name = `welcome-${kind}${language === "es" ? "" : `.${language}`}`;
    writeFileSync(new URL(`${name}.html`, import.meta.url), html(mail, t));
    writeFileSync(new URL(`${name}.txt`, import.meta.url), plain(mail, t));
    subjects[language][kind] = mail.subject;
  }
}
writeFileSync(new URL("subjects.json", import.meta.url), `${JSON.stringify(subjects, null, 2)}\n`);
