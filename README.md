# 🌲 Woodland Conservation Area Website

**Team Init · CSCI 3428 Software Engineering · Saint Mary's University · Fall 2026**

A bilingual, accessible guide to the **French Village Conservation Woodland**: 27 acres of protected forest and wetland behind St. Paul's Anglican Church, 71 St. Pauls Lane, French Village, St. Margaret's Bay, Nova Scotia.

Visitors can read about the woodland's history, explore its plants and animals, walk the 1 km trail with an interactive map, and meet the **Talking Trees**. Everything can be read or listened to, in **English or French**, with a place ready for **Mi'kmaw** content from the community.

---

## 🌿 What the website does

### For visitors on the trail
- **Interactive trail map** with all 8 trail stops. Each stop has its own audio in English and French, and the map can show where you are using your phone's GPS.
- **Talking Trees:** five trees along the trail (Yellow Birch, Red Maple, Black Spruce, White Pine and an Apple Tree) each tell their own story. Walk within 10 m of a tree, or scan the QR code on its sign, and its card opens.
- **Stamps game:** listen to a tree's story to collect its stamp. Your stamps are saved on your phone, so you can find all five over several visits.
- **Three map views:** Overview (stops and trees), Trail (stops only) and Talking Trees (trees and stamps).

### For visitors at home
- **Ecology guide:** 35 local species, filtered by flora, fauna and fungi.
- **History** of French Village and the land, plus a page on **natural burial** in the woodland.
- **Gallery** of woodland photos, and a **contact form** to send a message or share a photo.
- **Live weather** at the woodland.

### For every visitor
- **Listen to everything:** narration on every page, and a spoken description for every photo. Only one clip plays at a time.
- **English ⇄ French:** one click switches all text and audio. Choosing **Mi'kmaw** shows a notice that content is being prepared with the community.
- **Light and dark mode**, following the client's accessibility guidelines: Calibri, larger text, no bold, no red or green, pale yellow text in dark mode.
- **Remembers your choices:** language, display mode and stamps are kept after a refresh.
- **Works on any screen:** phones, tablets, laptops and large monitors.

**Pages:** Home · About · Map · Ecology · Gallery · Natural Burial · Shop · Contact

---

## 🔒 Security

- **Contact form:** every field is checked and cleaned, a hidden field catches bots, and each browser can send one message per minute. Error messages appear in English and French.
- **Photo uploads:** file type, size and signature are checked, and location data is removed from photos.
- **Content Security Policy:** the built site only runs its own scripts and only contacts the services it needs (OpenStreetMap, Open-Meteo).
- **No secrets:** no passwords or API keys are stored in this repo.

---

## 🧪 Testing

Cypress tests cover every main feature:

| Test file | What it checks |
|---|---|
| `language.cy.js` | English/French switching, remembered after reload, Mi'kmaw notice |
| `talking-trees.cy.js` | Map views, tree cards, QR links, GPS arrival (simulated), stamps saved after reload |
| `contact.cy.js` | Required fields, email format, French errors, bot trap, one-minute cooldown |
| `display-modes.cy.js` | Light and dark modes |
| `mobile-layout.cy.js` | Layout on a phone screen |
| `home.cy.js`, `map.cy.js`, `ecology.cy.js` | Home, map and ecology pages |
| `cypress/component/` | Single components (Footer, Weather, Homepage, Ecology) |

```bash
npm run dev            # terminal 1: start the site on http://localhost:5173
npm run cypress:run    # terminal 2: run every test
```

> Cypress expects the site on port **5173**. If `npm run dev` says 5174, another copy is already running. Stop it first.

---

## 🚧 Limitations and next steps

| Limitation | Why | How we'd fix it |
|---|---|---|
| Phone GPS doesn't work on ugdev | Phones only share location with secure (https) sites, and ugdev is http | Host on an https server and point the QR codes to it |
| Contact messages aren't delivered | The site has no mail server behind it | Connect the form to an email service |
| Shared photos aren't stored | There is no storage or database behind the site | Add cloud storage, with volunteers approving each photo |
| Tree locations are approximate | The trees were placed near the trail stops for the demo | Record each tree's real GPS point with the client |
| No Mi'kmaw content yet | It must come from the community, never machine translation | Work with Mi'kmaw speakers and add their text and audio |

---

## 👥 Team

| Name | Role |
|---|---|
| Sumit Ahmed | Team Lead · language system, map and Talking Trees, QR codes |
| Navneet Kaur | Team Lead · photo audio descriptions, narration, security |
| Hafsa Zubair | Light and dark modes, client design rules |
| Jazrel Bueno | Page narration, audio player, text |
| Aroll Dean | Navigation, testing, mobile layout |

The team lead role alternated between Sumit and Navneet each sprint.

---

## 🛠 Tech stack

- **React 18** + **Vite**
- **Tailwind CSS** (theme and client colour rules in `tailwind.config.js`)
- **React Router** for pages
- **Leaflet** / **React Leaflet** for the trail map
- **Open-Meteo** for weather (no API key needed)
- **Cypress** for end-to-end and component tests

---

## 🚀 Running it locally

You need **Node.js 22** or newer.

```bash
git clone https://github.com/SumitAhmed005/Woodland-Conservation---Team-Init.git
cd Woodland-Conservation---Team-Init
npm install
npm run dev
```

Then open **http://localhost:5173**. To get the latest version later: `git checkout main`, `git pull`, `npm install`, `npm run dev`.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally, reloading as you edit |
| `npm run build` | Builds the site into `dist/` for the server |
| `npm run preview` | Serves the built site locally to check it before deploying |
| `npm run cypress:open` | Opens Cypress to run tests one by one |
| `npm run cypress:run` | Runs every test in the terminal |

---

## 📁 Project structure

```
src/
├── App.jsx                Page routes
├── main.jsx               Starting point: wraps the app in the language system
├── locales/               🌐 en.json, fr.json, mic.json + LanguageContext (the t("key") function)
├── appearance/            🌗 Light and dark modes, client colour rules, backgrounds
├── layout/                🧭 Navigation, Footer, Mi'kmaw notice, page titles
├── pages/                 📄 One file per page (Sitemap.jsx = the map + Talking Trees)
├── talkingTrees/          🌳 Tree card, stamps panel, saved stamps
├── components/            🔊 NarrationButton (page/stop/tree audio), ImageAudioButton (photo audio)
├── widgets/               ⛅ WeatherWidget
├── utils/                 audioController (one clip at a time), contactValidation, geo (GPS distances)
└── data/                  map.json, talkingTrees.json, ecologydata.json, imageAudio.json

public/
├── audio/en|fr/           🔊 Page narration, stops/, trees/ and images/ (same file names in each language)
├── qr/                    🔳 Talking Trees QR codes + printable sheet (index.html)
├── llms.txt, sitemap.xml, robots.txt
└── images/

cypress/
├── e2e/                   🧪 Full-page tests
└── component/             🧪 Single-component tests
```

### Quick find

| I want to change… | Go to |
|---|---|
| Any text on the site | `src/locales/en.json` and `fr.json` |
| A page's layout | `src/pages/<PageName>.jsx` |
| Nav bar links | `src/layout/Navigation.jsx` |
| Colours, fonts, modes | `src/appearance/` and `tailwind.config.js` |
| Trail stops | `src/data/map.json` (+ names under `map.pois` in the language files) |
| Talking Trees | `src/data/talkingTrees.json` (+ stories under `talkingTrees.trees`, audio in `public/audio/<lang>/trees/`) |
| QR codes | `SITE_URL=<site address> node scripts/makeTreeQrCodes.mjs` |
| Species | `src/data/ecologydata.json` |
| Photo audio | `src/data/imageAudio.json` and `public/audio/images/<lang>/` |

### Adding text

All text lives in the language files, never typed straight into a page. Add the same key to `en.json` and `fr.json`, then use `t("section.key")` in the page. A missing French or Mi'kmaw key falls back to English, so a page never breaks. **Mi'kmaw text is never machine-translated:** only content approved by the community goes into `mic.json`.

---

## 🖥 Deploying to ugdev

The site is set up to run on `ugdev.cs-smu.ca`, port **5727**: http://ugdev.cs-smu.ca:5727

**First time** (logged in to the team account):

```bash
nvm use 22
git clone https://github.com/SumitAhmed005/Woodland-Conservation---Team-Init.git ~/woodland
cd ~/woodland
CYPRESS_INSTALL_BINARY=0 npm install
npm run build
nohup npx vite preview --host --port 5727 --strictPort > ~/woodland.log 2>&1 &
echo $! > ~/woodland.pid
```

**Updating after changes on main:**

```bash
cd ~/woodland
kill $(cat ~/woodland.pid)
git pull
CYPRESS_INSTALL_BINARY=0 npm install
npm run build
nohup npx vite preview --host --port 5727 --strictPort > ~/woodland.log 2>&1 &
echo $! > ~/woodland.pid
```

Server login details are shared privately within the team and are **never committed to this repo**.

---

## 🤝 Team workflow

- Pull before you start: `git checkout main`, then `git pull`
- Work on a branch, open a pull request into `main`, and have a teammate review it before merging
- Never commit `.env` files, API keys, passwords or `node_modules`
- Tasks are tracked in Jira, one person per task

---

## 🙏 Credits

- Built on the original code base by **Group 26G**, CSCI 3428 Fall 2025, and extended by Team Init.
- Species information from *Natural History of the French Village Conservation Woodland* (Patriquin et al., 2021).
- Map data © OpenStreetMap contributors · Weather data by Open-Meteo.
