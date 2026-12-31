/**
 * Builds the welcome emails: `node emails/build.mjs`.
 *
 * Tables, inline styles and text only: no images, so nothing gets blocked. The
 * van is drawn with colored cells and the poster rings are nested tables. Mail apps that load
 * web fonts show Shrikhand; the rest fall back to a bold italic serif.
 *
 * {{celular}} is the only placeholder, for the beta. The backend fills it from
 * its own fixed values: "tu Android", "tu iPhone" or "tu celular".
 */
import { writeFileSync } from "node:fs";

const INK = "#0b0b10";
const PINK = "#ff1f8f";
const ORANGE = "#ff6a00";
const YELLOW = "#ffe600";
const GREEN = "#2bff5a";

const DISPLAY = "font-family:Shrikhand,'Cooper Black',Georgia,'Times New Roman',serif;font-weight:bold;font-style:italic;";
const BODY = "font-family:Figtree,'Segoe UI',Helvetica,Arial,sans-serif;";
const CONTACT = "privacidad@poray.app";

const MAILS = {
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
};

const STEPS = [
  [GREEN, "1. Créala", "Sal a la ruta y Poray va dibujando tu camino."],
  [YELLOW, "2. Pásala", "Mándala por WhatsApp como quien manda un meme."],
  [ORANGE, "3. Síguela", "Tu gente la sigue, aunque se vaya la señal."],
];

const table = (attributes, content) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" ${attributes}>${content}</table>`;

/** Concentric poster frames, outermost color first. */
const rings = (colors, content) =>
  colors.reduceRight(
    (inner, color, index) =>
      table(
        `bgcolor="${INK}" style="background-color:${INK};border:3px solid ${color};border-radius:${34 - index * 6}px;border-collapse:separate;"`,
        `<tr><td style="padding:${index === colors.length - 1 ? 0 : 5}px;">${inner}</td></tr>`,
      ),
    content,
  );

const road = [PINK, ORANGE, YELLOW]
  .map((color) => `<tr><td height="5" bgcolor="${color}" style="height:5px;font-size:0;line-height:0;background-color:${color};">&nbsp;</td></tr><tr><td height="4" style="height:4px;font-size:0;line-height:0;">&nbsp;</td></tr>`)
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
      .map(
        ([width, color, radius]) =>
          `<td width="${width}" height="${height}"${color ? ` bgcolor="${color}"` : ""} style="width:${width}px;height:${height}px;padding:0;font-size:0;line-height:0;${color ? `background-color:${color};` : ""}${radius ? `border-radius:${radius};` : ""}"></td>`,
      )
      .join("")}</tr></table>`,
).join("");

const button = (label, url) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td bgcolor="${YELLOW}" style="background-color:${YELLOW};border-radius:8px;border-right:5px solid ${PINK};border-bottom:5px solid ${PINK};">
<a href="${url}" style="display:inline-block;padding:15px 26px;${BODY}font-size:18px;line-height:22px;font-weight:bold;color:${INK};text-decoration:none;">${label}</a>
</td></tr></table>`;

const html = (mail) => `<!doctype html>
<html lang="es-PE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${mail.subject}</title>
<style>
@font-face { font-family: Shrikhand; font-style: italic; font-weight: 100 900; src: url("https://poray.app/fonts/shrikhand.woff2") format("woff2"); }
@media (max-width: 480px) {
  .pad { padding-left: 22px !important; padding-right: 22px !important; }
  .word { font-size: 62px !important; line-height: 72px !important; }
  .title { font-size: 34px !important; line-height: 40px !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background-color:${INK};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:${INK};">${mail.preheader}</div>
${table(
  `bgcolor="${INK}" style="background-color:${INK};"`,
  `<tr><td align="center" style="padding:20px 10px 32px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">

<tr><td>
${rings(
  [PINK, GREEN, YELLOW, ORANGE],
  table(
    "",
    `<tr><td align="center" class="word" style="padding:26px 12px 22px;${DISPLAY}font-size:88px;line-height:100px;color:${YELLOW};text-shadow:4px 4px 0 ${PINK};">Poray</td></tr>`,
  ),
)}
</td></tr>

<tr><td align="right" style="padding:18px 34px 0;">${van}</td></tr>
<tr><td>${table("", road)}</td></tr>

<tr><td class="pad" style="padding:30px 34px 0;">
<h1 class="title" style="margin:0;${DISPLAY}font-size:44px;line-height:50px;color:${YELLOW};text-shadow:3px 3px 0 ${PINK};">${mail.title}</h1>
<p style="margin:18px 0 0;${BODY}font-size:20px;line-height:30px;font-weight:bold;color:#ffffff;">${mail.lead}</p>
<p style="margin:14px 0 0;${BODY}font-size:18px;line-height:28px;color:#ffffff;">${mail.text}</p>
<p style="margin:26px 0 0;${BODY}font-size:18px;line-height:28px;font-weight:bold;color:${GREEN};">Así de fácil va a ser:</p>
</td></tr>

<tr><td style="padding:14px 0 0;">
${STEPS.map(
  ([color, title, text]) =>
    table(
      "",
      `<tr><td class="pad" bgcolor="${color}" style="padding:18px 34px 20px;background-color:${color};border-bottom:5px solid ${INK};">
<p style="margin:0;${DISPLAY}font-size:28px;line-height:34px;color:${INK};">${title}</p>
<p style="margin:4px 0 0;${BODY}font-size:17px;line-height:25px;font-weight:bold;color:${INK};">${text}</p>
</td></tr>`,
    ),
).join("\n")}
${table(
  "",
  `<tr><td class="pad" bgcolor="${PINK}" style="padding:28px 34px 30px;background-color:${PINK};">
<p style="margin:0;${DISPLAY}font-size:30px;line-height:37px;color:${INK};">${mail.askTitle}</p>
<p style="margin:8px 0 0;${BODY}font-size:18px;line-height:27px;font-weight:bold;color:${INK};">${mail.ask}</p>
</td></tr>`,
)}
</td></tr>

<tr><td class="pad" style="padding:32px 34px 0;">${button("Ver cómo funciona", "https://poray.app/#como")}
<p style="margin:26px 0 0;${DISPLAY}font-size:26px;line-height:32px;color:${GREEN};">¡Por ahí es!</p>
<p style="margin:2px 0 0;${BODY}font-size:17px;line-height:26px;color:#ffffff;">El equipo de Poray</p>
</td></tr>

<tr><td class="pad" style="padding:34px 34px 0;">
<p style="margin:0;padding-top:20px;border-top:2px solid #43434f;${BODY}font-size:14px;line-height:22px;color:#c9c9d2;">
${mail.why} ${mail.leave}
<a href="mailto:${CONTACT}?subject=${encodeURIComponent(mail.leaveSubject)}" style="color:${GREEN};">${mail.leaveLink}</a>.</p>
<p style="margin:12px 0 0;${BODY}font-size:14px;line-height:22px;color:#c9c9d2;">
LINK FAST S.A., Calle Rey de Bahamonde 116, Santiago de Surco, Lima, Perú.
<a href="https://poray.app/privacidad/" style="color:${GREEN};">Política de privacidad</a></p>
</td></tr>

</table>
</td></tr>`,
)}
</body>
</html>
`;

const plain = (mail) => `${mail.title.toUpperCase()}

${mail.lead}

${mail.text}

Así de fácil va a ser:
${STEPS.map(([, title, text]) => `${title}: ${text}`).join("\n")}

${mail.askTitle.toUpperCase()}
${mail.ask}

Mira cómo funciona: https://poray.app/#como

¡Por ahí es!
El equipo de Poray

--
${mail.why} ${mail.leave}
Escríbenos a ${CONTACT} con el asunto «${mail.leaveSubject}».
LINK FAST S.A., Calle Rey de Bahamonde 116, Santiago de Surco, Lima, Perú.
Política de privacidad: https://poray.app/privacidad/
`;

for (const [kind, mail] of Object.entries(MAILS)) {
  writeFileSync(new URL(`welcome-${kind}.html`, import.meta.url), html(mail));
  writeFileSync(new URL(`welcome-${kind}.txt`, import.meta.url), plain(mail));
}
writeFileSync(
  new URL("subjects.json", import.meta.url),
  JSON.stringify(Object.fromEntries(Object.entries(MAILS).map(([kind, { subject }]) => [kind, subject])), null, 2) + "\n",
);
