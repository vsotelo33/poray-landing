# Poray landing page

Marketing site for [Poray](https://poray.app), built with [Astro](https://astro.build) and
hosted on GitHub Pages. It is fully static. Sign-ups go straight from the browser to Firestore.

## Development

Requires Node 22.23.4 or newer.

```sh
npm install
npm run dev         # local server
npm run check       # types
npm test            # form logic
npm run test:rules  # Firestore rules, in the local emulator (needs Java 21)
npm run build       # static site in dist/
```

## Where things are

| Path | Contents |
| --- | --- |
| `src/config/site.ts` | Everything to fill in: contact, legal details and Firebase settings |
| `src/lib/motion.ts` | Entrances, the combi and the route that draws itself. Off for reduced motion |
| `emails/` | Welcome emails sent by the backend. Edit `build.mjs` and run `node emails/build.mjs` |
| `design/` | Vector sources of the PNGs in `src/assets/brand`. The page uses the PNGs: phones redrew the vector rings on every scroll |
| `src/i18n/` | Every visible text, in Spanish (`es.ts`) and English (`en.ts`). `form.ts` is the part the browser needs |
| `src/views/` | The landing and the privacy policy, shared by both languages |
| `src/components/` | One file per section of the page |
| `src/pages/` | Addresses: Spanish at `/`, English at `/en/` |
| `src/lib/signup.ts` | Form validation |
| `src/lib/firestore.ts` | The single write to Firestore |
| `firestore.rules` | Who can do what with the sign-ups |

## Opening the sign-up form

The form shows "El registro abre muy pronto" until every value in `src/config/site.ts` is set
and `DATA_BANK_REGISTERED` is `true`,
because Peruvian law requires naming who is responsible for the data.

1. Create a project in the [Firebase console](https://console.firebase.google.com) on the free
   Spark plan, without a billing account.
2. Create a Firestore database in **production mode**. The location cannot be changed later and
   its country goes in the privacy policy. `southamerica-west1` is Santiago, Chile.
3. Paste `firestore.rules` into Firestore > Rules and publish.
4. Add a web app in Project settings, and copy `projectId` and `apiKey` to `src/config/site.ts`.
   Both are public by design: the rules are what protects the data.
5. In [Google Cloud credentials](https://console.cloud.google.com/apis/credentials), restrict the
   key to the site's domain and to the Cloud Firestore API.
6. Register the data bank with Peru's
   [data protection authority](https://www.gob.pe/8060-inscribir-banco-de-datos-en-el-registro-nacional-de-proteccion-de-datos-personales).

Sign-ups appear in the `signups` collection of the Firebase console. The website can add them but
not read, change or delete them. To honour a deletion request, delete the document there.

If a consent text changes, edit it in `src/i18n/form.ts`. Each sign-up stores the exact text the
person accepted, which also tells the language they used.

## Deployment

Every push to `main` is checked and deployed by `.github/workflows/deploy.yml`. In the repository,
Settings > Pages > Source must be **GitHub Actions**.

To use the real domain, set it in Settings > Pages > Custom domain, point its DNS to GitHub Pages
and run the workflow again. Until then the site asks search engines not to index it, so the
github.io address does not compete with poray.app.
