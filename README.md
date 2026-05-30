# 🎓 Internshala Clone — Internship Search Page

A pixel-perfect clone of Internshala's internship search page built with **React + Vite**.

## ✨ Features

- 🔍 **Live Search** — Search by title, company, location, or skill
- 🎛️ **Frontend Filters** — Filter by Profile, Location, Duration, Stipend (no re-fetching)
- 🏷️ **Active Filter Chips** — Visual chips with one-click removal
- 📱 **Fully Responsive** — Mobile drawer for filters on small screens
- ⚡ **API-Ready** — Tries real Internshala API first, falls back to mock data

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── FilterPanel.jsx
│   ├── ActiveFilters.jsx
│   ├── InternshipList.jsx
│   └── InternshipCard.jsx
├── hooks/
│   └── useInternships.js
├── data/
│   └── mockData.js
├── utils/
│   └── api.js
├── App.jsx
└── index.css
```

## 🚀 Getting Started

```bash
git clone https://github.com/YOUR_USERNAME/internshala-clone.git
cd internshala-clone
npm install
npm run dev
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag /dist to app.netlify.com/drop
```

### GitHub Pages
1. Add `"homepage": "https://YOUR_USERNAME.github.io/internshala-clone"` to package.json
2. Add `base: '/internshala-clone/'` to vite.config.js
3. `npm install --save-dev gh-pages`
4. Add deploy scripts to package.json
5. Run `npm run deploy`

## 🛠️ Tech Stack

- **React 18** + **Vite**
- **Lucide React** for icons
- Pure **CSS** with custom properties

## 📝 LinkedIn Post

> 🚀 Built an Internshala Internship Search clone with React!
>
> ✅ Frontend filtering (Profile / Location / Duration / Stipend)
> ✅ Live search | ✅ Mobile responsive | ✅ Clean modular code
>
> 🔗 Live: [YOUR_URL] | 💻 GitHub: [YOUR_REPO]
>
> #React #WebDevelopment #JavaScript #Internship

