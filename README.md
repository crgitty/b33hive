# B33HIVE Website

Premium static site for B33HIVE — media-first growth and production company.

## Pages

- `index.html` — Homepage
- `services.html` — Services Hub (5-pillar interactive)

## Structure

```
b33hive/
├── index.html
├── services.html
├── css/
│   ├── style.css      # Shared styles (nav, footer, buttons)
│   ├── home.css       # Homepage-specific styles
│   └── services.css   # Services page styles
├── js/
│   └── services.js    # Pillar tab switching
└── README.md
```

## Deploy

This is a static site — no build step required.

### Vercel (recommended)
1. Push this repo to GitHub
2. Go to vercel.com → New Project → Import from GitHub
3. Select this repo — Vercel auto-detects static HTML
4. Deploy — done

### Local dev
Open `index.html` in a browser, or run:
```bash
npx serve .
```

## Fonts
Loaded via Google Fonts CDN:
- Bebas Neue (display headings)
- DM Sans (body copy)
