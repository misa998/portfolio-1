# Portfolio

A single-page portfolio website built with **Angular 22** and **TypeScript**, created as a hands-on project for learning modern Angular.
All content is placeholder (lorem ipsum) data.

![Portfolio screenshot](docs/Portfolio1%20screenshot.png)

## Features

- **Single-page layout** – the header links smoothly scroll to sections: Home, About, Services, Contact
- **Responsive design** – works on phones, tablets and desktops
- **Mobile hamburger menu** – animated icon, closes on link click or `Escape`
- **Hero section** – headline, subtitle, call-to-action buttons and quick facts
- **About section** – overlapping "bubble" stats for social platforms
- **Services** – responsive card grid rendered from typed data
- **Contact form** – Reactive Forms with validation and error messages
- **Footer** – inverted closing call to action, socials and "back to top"
- **Accessible** – semantic HTML, labelled form fields, `aria` attributes, visible focus states

## Design

| | |
|---|---|
| Background | `#dad3c8` (beige) |
| Font | [Agdasima](https://fonts.google.com/specimen/Agdasima) |
| Primary button | black |
| Secondary button | white |
| Buttons | always uppercase |
| Dividers | thin black lines, as wide as the content (not the page) |

## Angular concepts practised

- Standalone components and component `imports`
- Signals: `signal()`, `.set()`, `.update()`
- Signal inputs: `input()`
- Built-in control flow: `@if`, `@for … track`
- Property, attribute, class and event binding
- Reactive Forms: `FormGroup`, `FormControl`, `Validators`
- Lazy-loaded routes with `loadComponent`
- `NgOptimizedImage` (`ngSrc`)
- Host listeners via the `host` metadata
- Global vs. component-scoped SCSS, design tokens with CSS variables

## Tech stack

- [Angular](https://angular.dev) 22
- TypeScript
- SCSS

## Getting started

**Requirements:** [Node.js](https://nodejs.org) (LTS) and npm.

```bash
# install dependencies
npm install

# start the dev server at http://localhost:4200
npm start

# production build (output in dist/)
npm run build

# run unit tests
npm test
```

## Project structure

```
src/
├── app/
│   ├── layout/
│   │   ├── header/        # logo, navigation, hamburger menu
│   │   └── footer/        # closing call to action, socials, copyright
│   ├── pages/
│   │   └── home/          # all page sections + contact form
│   ├── app.routes.ts      # routes (home is lazy-loaded)
│   └── app.ts             # root component
├── styles/
│   ├── _tokens.scss       # colors, spacing, typography (CSS variables)
│   ├── _base.scss         # reset and base element styles
│   ├── _layout.scss       # container and layout helpers
│   ├── _components.scss   # shared buttons, cards, sections, form fields
│   ├── _utilities.scss    # small helper classes
│   └── _breakpoints.scss  # responsive breakpoint mixins
└── styles.scss            # imports all global style partials
public/                    # static files (images, icons, favicon)
```

## Roadmap

- [ ] Portfolio section with category filter (`computed()` signals)
- [ ] FAQ accordion
- [ ] Highlight the active nav link while scrolling (`IntersectionObserver`)
- [ ] Downloadable CV
- [ ] Extract a reusable `Button` component

## License

This project is for learning purposes. Feel free to use it as inspiration.
