# West End Saloon | Restaurant Website

A responsive, multi-page restaurant website application developed for West End Saloon, an established local restaurant. The application provides visitors with an interactive way to explore the restaurant's food and drink menus, browse photos, learn about the business, and find contact information.

## Overview

This project involves designing and developing a custom restaurant website using React and modern frontend development practices. The application features reusable components, client-side routing, responsive layouts, custom CSS styling, image overlays, and interactive user interface functionality.

The design combines a rustic, Old West-inspired aesthetic with rock-and-roll influences to reflect the restaurant's atmosphere and identity.

## Features

- **Home:** Restaurant landing page featuring the business's branding and introduction.
- **Food Menu:** Organized food menu with dedicated categories and nested navigation.
- **Drinks Menu:** Dedicated drinks page with additional menu categories.
- **Desserts:** Dedicated dessert menu page.
- **Gallery:** Photo gallery showcasing the restaurant and its atmosphere.
- **About:** Information about the restaurant and its background.
- **Contact:** Restaurant contact information.
- **Responsive Design:** Layouts designed to adapt to different screen sizes and devices.
- **Interactive Navigation:** Client-side navigation and nested routes for seamless movement between pages.
- **Custom Styling:** Restaurant-specific typography, visual elements, image overlays, and styling.

## Technology Stack

| Technology        | Purpose                                    |
| ----------------- | ------------------------------------------ |
| React             | Component-based user interface development |
| JavaScript (ES6+) | Application logic and interactivity        |
| HTML5             | Page structure and content                 |
| CSS3              | Styling and responsive layouts             |
| React Router      | Client-side routing and nested navigation  |
| Vite              | Development server and build tooling       |
| Git & GitHub      | Version control and source code management |

## Application Structure

The application uses React Router to manage navigation between pages and nested menu categories.

```text
src/
├── components/
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx
│   ├── Food.jsx
│   ├── Drinks.jsx
│   ├── Desserts.jsx
│   ├── Gallery.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── SaloonStarters.jsx
│   ├── TotallyFried.jsx
│   ├── SoupAndSalad.jsx
│   ├── Entrees.jsx
│   ├── SaloonBurgers.jsx
│   ├── ChickenSandwiches.jsx
│   ├── SteakSandwiches.jsx
│   ├── Sandwiches.jsx
│   ├── Sides.jsx
│   └── DraftBeer.jsx
├── styles/
│   └── main.css
└── App.jsx
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/lexidrey/West-End-Saloon-Restaurant-Website.git
```

2. Navigate to the project directory:

```bash
cd West-End-Saloon-Restaurant-Website
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local development URL provided by Vite in your browser.

### Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Development

This application is actively being developed. Additional functionality, refinements, and improvements will be incorporated as development progresses.

---

**Project:** West End Saloon Restaurant Website  
**Type:** Frontend Web Application  
**Status:** In Development
