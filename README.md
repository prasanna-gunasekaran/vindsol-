# Vindsol Heat Pumps — Official Product Catalog & Technical Portal

A Vite-powered web application for **Vindsol Heat Pumps** (Mechzephyr Engineering Pvt Ltd), providing an interactive product catalog, technical documentation portal, project showcase, quotation engine, and client-side profile/RBAC management.

## Tech Stack

- **Build Tool:** [Vite](https://vitejs.dev/) (`^8.2.0`)
- **Frontend:** Vanilla HTML5, CSS3, ES Modules JavaScript
- **Icons:** [Lucide Icons](https://lucide.dev/)
- **Deployment:** Configured for [Netlify](https://www.netlify.com/) via `netlify.toml`

## Key Features

- **Multi-Page SPA Navigation** (`Home`, `Products`, `Projects`, `Blog`, `About`, `Support`, `Contact`)
- **Product Catalog:** Air Source (Domestic & Commercial/EVI), Thermodynamic Solar, Swimming Pool & Spa, and accessories
- **Technical Documents & Assets:** Official datasheets, spec sheets, product images, and leadership assets
- **Instant Quotation Engine & Profile/RBAC:** Client-side quotation workflow backed by `localStorage`
- **Responsive Design:** Styled via `src/styles/main.css`

## Project Structure

```text
vindsolweb/
├── public/
│   └── assets/
│       ├── docs/             # Technical PDFs, spec sheets, and datasheets
│       ├── extracted_rar/    # Product & app image archives
│       ├── extracted_zip/    # Extracted image assets
│       ├── leaders/          # Leadership team photos
│       └── products/         # Product photography and schematics
├── src/
│   ├── assets/               # Brand assets, videos, and source Vindsol data
│   ├── styles/
│   │   └── main.css          # Primary application stylesheet
│   ├── counter.js
│   ├── main.js               # Catalog data, routing, RBAC & quotation engine
│   └── style.css
├── index.html                # Application entry HTML
├── netlify.toml              # Netlify build & SPA redirect configuration
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment (Netlify)

This repository includes a `netlify.toml` configured to run `npm run build`, publish `dist/`, and rewrite all routes to `/index.html` with HTTP `200` for SPA navigation.

## Contact

- **Company:** Mechzephyr Engineering Pvt Ltd
- **Phone:** +91 9900017902
- **Email:** sales@vindsol.in
