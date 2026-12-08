# 🌲 Woodland Conservation Area Website

**Team Init · CSCI 3428 Software Engineering · Saint Mary's University · Fall 2026**

The website for the French Village Conservation Woodland, 27 acres of protected forest and wetland behind St. Paul's Anglican Church at 71 St. Pauls Lane, French Village, Nova Scotia.

Visitors can explore the woodland's history and ecology, follow the 1 km trail and meet the Talking Trees on an interactive map with GPS and QR codes, and listen to narration, in **English, French and Mi'kmaq**.

---

## ✨ Features

| Feature | What it does |
|---|---|
| **Three languages** | Switch between English, French and Mi'kmaq from the nav bar. The choice is remembered. Mi'kmaq content is added only as it is provided by the community. Until then, a notice explains this and pages fall back to English. |
| **Image audio** | Every photo has a play button that reads its description aloud in English or French |
| **Interactive trail map** | All 8 trail stops, woodland areas, GPS "you are here", and each stop's audio when you're within 3 m of it |
| **Talking Trees** | Their own map view: 5 trees near the trail. Walk within 10 m (GPS) or scan a tree's QR code and its card pops up with a photo, its story and Play/Stop. Each tree found earns a stamp. The overview shows the trail stops and the trees together |
| **Ecology guide** | 35 local species (flora, fauna, fungi) with photos and a category filter |
| **Light and dark modes** | Follow the client's guidelines: black text in light mode, pale yellow in dark, Calibri, no bold, one consistent button colour |
| **Live weather** | Current conditions at the woodland, from Open-Meteo (no API key) |
| **Responsive** | Works on phones, tablets, laptops and large monitors |
| **Secure by default** | Contact form checks and cleans every field, blocks bots and repeat sending; gallery uploads are checked and cleaned; the built site sends a Content Security Policy |
| **Easy to find** | Page titles in the current language, a page description and preview tags, `sitemap.xml`, `robots.txt` and `llms.txt` for search engines and AI tools |

**Pages:** Home · About · Map · Ecology · Gallery · Natural Burial · Shop · Contact

---

## 👥 Team

| Name | Role |
|---|---|
| Sumit Ahmed | Team Lead (alternating sprints) |
| Navneet Kaur | Team Lead (alternating sprints) |
| Hafsa Zubair | Developer |
| Jazrel Bueno | Developer |
| Aroll Dean | Developer |

---

## 🛠 Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (theme and client colour rules in `tailwind.config.js`)
- **React Router** for pages
- **Leaflet** / **React Leaflet** for the trail map
- **Open-Meteo** for weather
- **Cypress** for end-to-end and component tests

---

## 🚀 Getting Started

You need **Node.js 22** or newer.

```bash
git clone https://github.com/SumitAhmed005/Woodland-Conservation---Team-Init.git
cd Woodland-Conservation---Team-Init
npm install
npm run dev
```

Then open **http://localhost:5173**.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally, reloading as you edit |
| `npm run build` | Builds the site into `dist/` for the server |
| `npm run preview` | Serves the built site locally to check it before deploying |
| `npm run cypress:open` | Opens Cypress to run tests one by one |
| `npm run cypress:run` | Runs every test in the terminal |

> Always run commands from **inside the project folder**, never from your home folder.

---

## 📁 Project Structure

```
src/
├── App.jsx                Page routes (which URL shows which page)
├── main.jsx               Starting point: wraps the app in the language system
├── index.css              Global styles
│
├── locales/               🌐 Languages
│   ├── LanguageContext.jsx    Current language + the t("key") function
│   ├── en.json                All English text
│   ├── fr.json                All French text
│   └── mic.json               Mi'kmaq text (filled in as content is provided)
│
├── appearance/            🌗 Light and dark modes
│   ├── useDarkMode.js         Mode switch, remembered between visits
│   ├── theme.css              Text colours and rules from the client guidelines
│   ├── GlassPanels.jsx        Frosted-glass panels around each page
│   └── backgrounds/           Light and dark background images
│
├── layout/                🧭 On every page
│   ├── Navigation.jsx         Nav bar, "More" menu, language and mode switches
│   ├── MicNotice.jsx          "Mi'kmaq coming soon" notice
│   └── Footer.jsx
│
├── talkingTrees/          🌳 Talking Trees
│   ├── TreeCard.jsx           Pop-up card: photo, story, Play/Stop
│   ├── StampsPanel.jsx        The stamps game
│   └── useTreeStamps.js       Saves which trees were found
│
├── pages/                 📄 One file per page
│   ├── Homepage.jsx           /
│   ├── About.jsx              /about
│   ├── Sitemap.jsx            /sitemap (map + Talking Trees)
│   ├── Ecology.jsx            /ecology
│   ├── Gallery.jsx            /gallery
│   ├── NaturalBurial.jsx      /natural-burial
│   ├── Shop.jsx               /shop
│   └── Contact.jsx            /contact
│
├── components/
│   └── ImageAudioButton.jsx   Play button on each photo
├── widgets/
│   └── WeatherWidget.jsx
├── utils/
│   ├── imageAudioPlayer.js    Plays photo audio, one clip at a time
│   └── geo.js                 GPS distance helpers for the map
├── data/
│   ├── ecologydata.json       Species list
│   ├── imageAudio.json        Which audio file goes with which photo
│   ├── map.json               Trail stops, areas, GPS settings
│   └── talkingTrees.json      Talking Trees: positions, photos, audio files
└── assets/                🖼 Images used in pages

public/
├── audio/images/en|fr/    🔊 Photo audio (one MP3 per photo, per language)
└── images/

scripts/
└── makeImageAudio.mjs     Generates the photo audio files

narration/
└── script-template.md     How narration recordings are written and recorded

cypress/
├── e2e/                   🧪 Full-page tests
└── component/             🧪 Tests for single components
```

---

## 🔎 Quick Find

| I want to change… | Go to |
|---|---|
| Any text on the site | `src/locales/en.json` and `fr.json` |
| A page's layout | `src/pages/<PageName>.jsx` |
| Nav bar links or the "More" menu | `src/layout/Navigation.jsx` |
| Colours, fonts, light/dark mode | `src/appearance/` and `tailwind.config.js` |
| Trail stops on the map | `src/data/map.json` (+ names in `map.pois` in the language files) |
| Talking Trees | `src/data/talkingTrees.json` (+ names and stories in `talkingTrees.trees` in the language files, audio in `public/audio/<language>/trees/`) |
| Talking Trees QR codes | `node scripts/makeTreeQrCodes.mjs` → printable sheet at `/qr/index.html` |
| Species on the Ecology page | `src/data/ecologydata.json` (+ French names in `ecology.species`) |
| Photo audio | `src/data/imageAudio.json` and `public/audio/images/<language>/` |
| Add a new page | New file in `src/pages/`, then add a route in `src/App.jsx` and a link in `Navigation.jsx` |

---

## 🌐 Adding or Changing Text

All text lives in the language files. Never type text straight into a page.

**1. Add the English and French** under the same key in both files:

```json
// en.json
"shop": { "title": "Shop" }

// fr.json
"shop": { "title": "Boutique" }
```

**2. Use it in the page:**

```jsx
import { useLanguage } from "../locales/LanguageContext";

const { t } = useLanguage();
<h1>{t("shop.title")}</h1>
```

**Rules:**
- Every key in `en.json` must also exist in `fr.json`.
- If a key is missing in French or Mi'kmaq, the English text is shown instead, so the page never breaks.
- **Mi'kmaq content is never machine-translated.** It comes from the community through the client, and only approved content goes into `mic.json`.
- If you see a key like `home.title` on screen instead of text, that key is missing or misspelled in `en.json`.

---

## 🔊 Audio

**Photo audio** (done)
- Each photo has a play button (`ImageAudioButton`) that reads its description.
- Files live in `public/audio/images/en/` and `public/audio/images/fr/`, with the **same filename** in both.
- `src/data/imageAudio.json` links each photo to its file. The French file is picked automatically when French is selected.
- To regenerate files, see `scripts/makeImageAudio.mjs`.

**Trail stop audio**
- One recording per stop, per language: `public/audio/en/stops/` and `public/audio/fr/stops/` (same file names; the list is in the README in each folder).
- Plays from each stop's map popup at any time, and from the panel at the bottom of the map when you're within 3 m.

**Talking Trees audio**
- One recording per tree, per language: `public/audio/en/trees/` and `public/audio/fr/trees/` (file names are listed in the README inside each folder).
- Until a file is added, the tree card's Listen button says the recording is unavailable.

**Page narration** (in progress)
- Recorded narration for each page will go in `public/audio/en/` and `public/audio/fr/`.
- Follow `narration/script-template.md` for voice, pace and pauses.

---

## 🎨 Client Design Rules

From the client's Woodland Guidelines, built into the theme:
- **Font:** Calibri (Carlito as a free look-alike), single spaced, larger sizes
- **Never bold**
- **Light mode:** black text. **Dark mode:** pale yellow text.
- **No red, green or neon.** All buttons use one calm blue.

The theme already maps older green and red classes to the blue. For new code, use `accent-*` classes (for example `bg-accent-600`).

---

## 🔒 Security

- **Contact form** (`src/utils/contactValidation.js`): required fields, length limits, valid email, letters-only names, invisible characters and `<` `>` removed, a hidden field that catches bots, and one message per minute per browser.
- **Gallery uploads**: image type, size and file signature checked, photo location data removed, upload limit.
- **Content Security Policy** (`vite.config.js`): the built site only runs its own scripts and only contacts Open-Meteo, OpenStreetMap tiles and the few photo hosts it uses.
- No keys or passwords are stored in this repo.

---

## 🧪 Testing

```bash
npm run dev            # in one terminal
npm run cypress:open   # in another
```

- Full-page tests go in `cypress/e2e/`, single-component tests in `cypress/component/`.
- Name files after what they test, for example `language.cy.js` or `display-modes.cy.js`.

---

## 🖥 Deploying to ugdev

The site runs on `ugdev.cs-smu.ca`, port **5727**: http://ugdev.cs-smu.ca:5727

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

**Updating after new changes on main:**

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

## 🤝 Team Workflow

- **Pull before you start:** `git checkout main` then `git pull`
- **Work on a branch:** `git checkout -b your-name/feature`
- **Open a pull request** into `main`, and have a teammate review it before merging
- **Clear commit messages:** `git commit -m "Add language toggle to nav bar"`
- **Never commit** `.env` files, API keys, passwords or `node_modules`
- **Jira:** Task type only, one person per task, no subtasks. The last line of the description shows who did it and how long, for example `Sumit: 2 hours`.

---

## 🙏 Credits

- Built on the original code base by **Group 26G** (AAADM-conservation), CSCI 3428 Fall 2025, and extended by Team Init.
- Species information from *Natural History of the French Village Conservation Woodland* (Patriquin et al., 2021).
- Map data © OpenStreetMap contributors · Weather data by Open-Meteo.
