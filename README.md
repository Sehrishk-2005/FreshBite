# FreshBite (React)

## Chalane ka tareeqa
1. Apni purani website ka `images` folder is project ke `public/images/` mein copy karein (naam same rehne dein).
2. Terminal mein:
   ```
   npm install
   npm run dev
   ```
3. Live karne ke liye: `npm run build`, phir `dist` folder Netlify par drag and drop karein
   (`public/_redirects` pehle se maujood hai taake page refresh par 404 na aaye).

## Kya kahan hai
- `src/data/meals.js`: saare meals (naam, price, kcal, image). Yahin se menu badlein.
- `src/components/Hero3D.jsx`: 3D scene (Three.js)
- `src/components/Tilt.jsx`: 3D tilt cards
- `src/components/Cursor.jsx`: custom cursor + glow
- `src/components/SmoothScroll.jsx`: Lenis smooth scroll
- `src/index.css`: saari styling
