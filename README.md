# 🍽️ Recept Extractor PWA

Een Progressive Web App waarmee je recepten kunt ophalen uit elke URL of Instagram-post.
Installeerbaar op telefoon, met Share-integratie en JSONbin-opslag.

## 🚀 Deployment op Vercel

### Stap 1 — Zet project op GitHub
```bash
cd recipe-pwa
git init
git add .
git commit -m "Initial commit"
# Maak een repo aan op github.com en push:
git remote add origin https://github.com/jouwnaam/recipe-pwa.git
git push -u origin main
```

### Stap 2 — Deploy op Vercel
1. Ga naar [vercel.com](https://vercel.com) en log in
2. Klik **"Add New Project"** → importeer je GitHub repo
3. Vercel detecteert automatisch de configuratie
4. Klik **Deploy**

### Stap 3 — Voeg de Anthropic API-sleutel toe
1. In Vercel → jouw project → **Settings → Environment Variables**
2. Voeg toe:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** jouw sleutel van [console.anthropic.com](https://console.anthropic.com)
3. Klik **Save** en **Redeploy**

### Stap 4 — JSONbin instellen
1. Maak een gratis account aan op [jsonbin.io](https://jsonbin.io)
2. Ga naar **API Keys** en kopieer je Master Key
3. Open de app → ⚙️ **Instellingen** → plak je JSONbin sleutel
4. Bij de eerste opslag wordt automatisch een bin aangemaakt

---

## 📱 Installeren op telefoon

### iOS (Safari)
1. Open de app-URL in Safari
2. Tik op het **Deelknop** (vak met pijl omhoog)
3. Scroll naar beneden → **"Zet op beginscherm"**

### Android (Chrome)
1. Open de app-URL in Chrome
2. Tik op het banner onderaan **"Installeren"**, of
3. Menu (⋮) → **"App installeren"** of **"Toevoegen aan beginscherm"**

---

## 📤 Recepten delen via je telefoon

Eenmaal geïnstalleerd:
1. Open Instagram, Safari, Chrome, etc.
2. Vind een recept
3. Tik **Delen** → kies **"Recepten"** (jouw PWA)
4. De app opent automatisch en start de analyse!

---

## 📁 Bestandsstructuur

```
recipe-pwa/
├── api/
│   └── analyze.js          # Vercel serverless function (Anthropic API proxy)
├── public/
│   ├── index.html          # Hoofdpagina: URL-invoer + receptweergave
│   ├── library.html        # Bibliotheekpagina: alle opgeslagen recepten
│   ├── manifest.json       # PWA manifest (met share_target)
│   ├── sw.js               # Service worker (offline caching)
│   └── icons/
│       ├── icon.svg
│       ├── icon-192.png
│       └── icon-512.png
├── package.json
├── vercel.json
└── README.md
```

## 🔧 Lokaal testen

```bash
npm install -g vercel
vercel dev
```

Bezoek `http://localhost:3000`
