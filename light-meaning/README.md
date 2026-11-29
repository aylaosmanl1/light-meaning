# Light / Meaning

**What if light changed the meaning?** An interactive study of how light intensity, direction, colour temperature and shadow change what an image says, built for a free-choice university course on optics and multimedia design.

**Ayla Osmanli, MKDfu-23 group, 2026**

Same face, same line ("No, I am your father."). Only the light changes. Drag the light around the film frame and watch the line go from heartfelt reveal to full villain energy to total mystery.

## What's inside

- **Live light lab**: drag the light directly on the frame, pick a mood, or fine-tune brightness, colour, shadows and extras. Every frame is calculated in the browser from real optics (inverse-square falloff, Lambert shading, soft shadows from area lights, fixed 5600 K white balance). The star is a pepper meme: the photo is converted into a colour map and a surface map (`img/pepper_a.png`, `img/pepper_n.png`) and relit live, not a filter.
- **Reading panel**: what the lighting "reads as", three meters (safe ↔ threatening, revealing ↔ concealing, warm ↔ cold) and a top-view lighting plot.
- **The four ingredients of light**: brightness, direction, colour and shadows explained in plain language, with optional "science bit" boxes.
- **How films use light**: Rembrandt lighting, The Godfather, Barry Lyndon, Blade Runner 2049 and Euphoria, each with a colour palette and a lab recreation, plus two advertising studies. Add your own stills to `img/stills/` (see the README there) and a Real / Lab switch appears on each card.
- **Same line, eight genres**: one actor and one line lit as documentary, thriller, horror, film noir, mystery, romance, sci-fi and music video.
- **My lighting plan**: OFFLINE, a 30-second vertical short film about switching off your phone, told through light from 23:47 to 07:10.
- **Conclusions and sources**.

## Project structure

```
light-meaning/
├── index.html        page content and layout
├── css/style.css     all styles (light theme, teal and orange palette)
├── js/renderer.js    the relighting engine (runs in a Web Worker)
├── js/app.js         lab controls, mood logic, page content and diagrams
├── favicon.svg
└── README.md
```

No build step, no frameworks, no dependencies. Fonts (Unbounded and Outfit) load from Google Fonts.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Click **Deploy**. Every push to `main` redeploys automatically.

## Sources

Ramachandran (1988); Kleffner & Ramachandran (1992); Huttunen (2022, 2025); Kruithof (1941); Fotios (2017); Otterbring, Löfgren & Lestelius (2014); Creusen, Pont & Schoormans (2017); Journal of Research in Interactive Marketing (2024); CBS News and BFI on Gordon Willis; ZEISS (2022); American Cinematographer on Blade Runner 2049 and Euphoria. Full references with links are on the site.

OFFLINE is a fictional campaign created for this assignment.
