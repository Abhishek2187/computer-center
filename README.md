# Computer Center Website

A glass-style information website for the computer center taught by
**Debalina Mondal (Sneha di)**. Built with **HTML, CSS, JavaScript, React,
Redux Toolkit and Node.js (Vite)**. There is no backend: everything runs in
the browser.

Made with ❤️ by Abhishek.

## Features

- Glass (glassmorphism) design with a gradient background
- Floating technology icons (Python, HTML5, CSS3, JavaScript, MySQL/SQL,
  React, Java, Node.js, Git, Linux)
- Computer quotes that rotate automatically (pause / previous / next)
- Teacher profile, courses, and contact details
- Clickable phone number (tap to call on mobile)
- Photo gallery with a lightbox (Esc and arrow keys supported)
- Responsive layout for phones, tablets and desktops

## Redux state

| Slice      | What it holds                                   |
|------------|--------------------------------------------------|
| `quotes`   | current quote index, auto-rotate pause flag      |
| `gallery`  | which photo is open in the lightbox              |
| `ui`       | mobile navigation open / closed                  |

## Requirements

- Node.js 18 or newer (https://nodejs.org)

## Run it on your computer

```bash
# 1. Go into the project folder
cd computer-center

# 2. Install the packages (one time)
npm install

# 3a. Start the development server and open the link it prints
npm run dev

# 3b. OR build a single-file version for sharing
npm run build
```

After `npm run build`, the finished website is at **`dist/index.html`**.
That single file contains the whole site (code, styles and photos), so you can
double-click it to open it in any browser, or upload it to any static host.

## Project structure

```
computer-center/
├── index.html              # Page shell
├── vite.config.js          # Build settings (single-file output)
├── package.json
├── src/
│   ├── main.jsx            # React + Redux entry point
│   ├── App.jsx             # Page layout (section order)
│   ├── assets/             # The four photos
│   ├── components/         # Navbar, Hero, Courses, Teacher, QuoteCarousel,
│   │                       # Gallery, Lightbox, Contact, Footer, FloatingIcons
│   ├── data/
│   │   ├── centerInfo.js   # Name, address, phone, courses, icons (edit here)
│   │   ├── quotes.js       # Computer quotes (add more here)
│   │   └── photos.js       # Gallery photos (Sneha di's photo is last = far right)
│   ├── store/              # Redux store and slices
│   └── styles/global.css   # Glass styling and animations
└── dist/                   # Created by `npm run build`
```

## Things to know

- The floating technology logos and the Poppins font load from the internet.
  If you are offline, the icons show short text labels instead.
- To change the phone number, address or course details, edit
  `src/data/centerInfo.js`.
- To add a photo, put the image in `src/assets/` and add an entry to
  `src/data/photos.js`.
