# Developer Portfolio

Personal portfolio site for **Luis Rangel** — a Vite + React 19 app with themed sections, Firebase Firestore for some dynamic data, and Firebase Hosting for deploy.

- Live site: [https://luisrangelc.com/](https://luisrangelc.com/)
- Live site: [https://larc-dev.web.app/](https://larc-dev.web.app/)
- Local default: [http://localhost:3000](http://localhost:3000)

## Stack

| Area | Details |
|------|---------|
| Build | Vite 6 (`vite.config.js`), output to `build/` |
| UI | React 19, React Router 6, MUI 6 (`@mui/material`) |
| Data | Local files in `src/data/`; Skills / Education / Experience can also load from Firebase Firestore |
| Contact form | EmailJS (`@emailjs/browser`) |
| Hosting | Firebase Hosting (`firebase.json` → `build/`) |
| Theme | Set in `src/data/themeData.js` (currently `orangeThemeDark`) |
| Animations | Custom `src/components/Fade` (replaces `react-reveal`) |
| Styles helper | `src/utils/makeStyles.js` (Emotion CSS; MUI v4 `makeStyles` stand-in) |

No `.env` file is required for a local start — Firebase config lives in `src/firebase.js`.

## Quick start (first time on this machine)

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

Yarn also works (`yarn install` / `yarn start`). Prefer one package manager so lockfiles stay in sync.

If `node_modules` is corrupted or install was interrupted:

```bash
rm -rf node_modules
npm install
```

### Everyday commands

```bash
npm start               # Vite dev server → http://localhost:3000
npm run build           # production build into build/
npm run preview         # preview the production build locally
firebase deploy         # deploy hosting (requires Firebase CLI + login)
```

## Deploy

Project ID is `larc-dev` (see `.firebaserc` and `src/firebase.js`). Hosting serves the Vite `build/` folder.

```bash
npm run build
firebase deploy
```

### Firebase CLI auth

`firebase deploy` needs a valid Firebase CLI login. If you see:

```text
Error: Failed to get Firebase project larc-dev. Please make sure the project exists and your account has permission to access it.
```

the build is usually fine — the CLI session is stale (refresh/token → 401), even if `firebase login:list` still shows your email. Re-authenticate:

```bash
firebase login --reauth
firebase projects:list   # should include larc-dev
firebase deploy
```

If `larc-dev` still does not appear after a successful reauth, confirm the project exists and that Google account has access in the [Firebase Console](https://console.firebase.google.com/).

Optional: keep the CLI current with `npm i -g firebase-tools`.

### GitHub Actions (Firebase Hosting)

Workflows live under [`.github/workflows/`](.github/workflows/). Both use Node 22, `npm ci`, and `npm run build`, then deploy with [`FirebaseExtended/action-hosting-deploy`](https://github.com/FirebaseExtended/action-hosting-deploy).

Required secret: `FIREBASE_SERVICE_ACCOUNT_LARC_DEV` (Firebase service account JSON for project `larc-dev`).

| Workflow | File | Trigger | What it does |
|----------|------|---------|--------------|
| Deploy to Firebase Hosting on PR | [`firebase-hosting-pull-request.yml`](.github/workflows/firebase-hosting-pull-request.yml) | `pull_request` (same-repo PRs only) | Build + deploy a **preview** Hosting channel |
| Deploy to Firebase Hosting on merge | [`firebase-hosting-merge.yml`](.github/workflows/firebase-hosting-merge.yml) | `push` to `main` | Build + deploy to the **live** channel (`channelId: live`) |

#### `firebase-hosting-pull-request.yml`

```yaml
name: Deploy to Firebase Hosting on PR
on: pull_request
jobs:
  build_and_preview:
    if: ${{ github.event.pull_request.head.repo.full_name == github.repository }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: npm
      - name: Install Dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT_LARC_DEV }}
          projectId: larc-dev
```

#### `firebase-hosting-merge.yml`

```yaml
name: Deploy to Firebase Hosting on merge
on:
  push:
    branches:
      - main
jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repo
        uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: npm
      - name: Install Dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT_LARC_DEV }}
          channelId: live
          projectId: larc-dev
```

## Update app version

```bash
npm version patch
npm run version
```

To make `version.sh` executable:

```bash
chmod 755 version.sh
./version.sh
```

![Developer Portfolio website preview](https://raw.githubusercontent.com/PhantomScript/asset-container/b26b0ebaaa13bec7fac796ee0b8296676df6ee0b/developer-portfolio/website.svg)

## Want to create a professional portfolio but cannot figure out how to? Use Developer Portfolio and create your own personalised portfolio today! With multiple themes to choose from, our easily customisable, user friendly website is designed to cater to developers and freelancers alike

## Table of Contents :scroll

- [Stack](#stack)
- [Quick start (first time on this machine)](#quick-start-first-time-on-this-machine)
- [Deploy](#deploy)
- [GitHub Actions (Firebase Hosting)](#github-actions-firebase-hosting)
- [Sections](#sections-bookmark)
- [Demo](#demo-movie_camera)
- [Themes](#themes-art)
- [Installation](#installation-arrow_down)
- [Getting Started](#getting-started-dart)
- [Folder Structure](#folder-structure-open_file_folder)
- [Usage](#usage-joystick)
- [Hosting](#hosting-globe_with_meridians)
- [SEO](#seo-spider)
- [Packages Used](#packages-used-package)
- [APIs Used](#apis-used-world_map)
- [Fonts and Images](#fonts-and-images-performing-arts)
- [Upcoming Features](#upcoming-features-construction)

## Sections :bookmark

- HOME
- ABOUT
- RESUME
  - EDUCATION
  - SKILLS
  - EXPERIENCE
  - PROJECTS
  - Achievements
- SERVICES
  - TESTIMONIALS
- BLOG
- CONTACTS

## Demo :movie_camera

![Developer Portfolio demo](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/demo.gif)

## View the [live demo](https://dev-portfolio-template.netlify.app/)

## Themes :art

### Green :green_circle

![Green theme light mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/greenThemeLight.png)
![Green theme dark mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/greenThemeDark.png)

### Black & White :black_circle

![Black and white theme light mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/bwThemeLight.png)
![Black and white theme dark mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/bwThemeDark.png)

### Blue :large_blue_circle

![Blue theme light mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/blueThemeLight.png)
![Blue theme dark mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/blueThemeDark.png)

### Red :red_circle

![Red theme light mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/redThemeLight.png)
![Red theme dark mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/redThemeDark.png)

### Orange :orange_circle

![Orange theme light mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/orangeThemeLight.png)
![Orange theme dark mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/orangeThemeDark.png)

### Purple :purple_circle

![Purple theme light mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/purpleThemeLight.png)
![Purple theme dark mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/purpleThemeDark.png)

### Pink

![Pink theme light mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/pinkThemeLight.png)
![Pink theme dark mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/pinkThemeDark.png)

### Yellow :yellow_circle

![Yellow theme light mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/yellowThemeLight.png)
![Yellow theme dark mode](https://raw.githubusercontent.com/PhantomScript/asset-container/main/developer-portfolio/themes/yellowThemeDark.png)

## Installation :arrow_down

### You will need to download Git and Node to run this project

- [Git](https://git-scm.com/downloads)
- [Node](https://nodejs.org/en/download/)

## Also check the [React docs](https://react.dev/learn) and [Vite guide](https://vite.dev/guide/) if you are new to this stack

### Make sure you have a recent Node.js LTS on your computer

```bash
node --version
git --version
```

## Getting Started :dart

### Fork and Clone the repo

To fork the repo, click the fork button at the top right of the page. Once forked, open your terminal and run:

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/developer-portfolio.git
cd developer-portfolio
```

### Install packages from the root directory

```bash
npm install
```

Or:

```bash
yarn install
```

### Start the development server

```bash
npm start
```

Or:

```bash
yarn start
```

The app opens at [http://localhost:3000](http://localhost:3000).

Routes:

- `/` — main portfolio
- `/blog` — blog page
- `/projects` — projects page

### Where to edit content

| What | File |
|------|------|
| Name, title, resume | `src/data/headerData.js` |
| Theme | `src/data/themeData.js` |
| About, projects, skills, experience, etc. | other files in `src/data/` |
| Firebase project config | `src/firebase.js` |
| SEO / HTML shell | `index.html` (project root) |

## Folder Structure :open_file_folder

```bash
├── LICENSE
├── README.md
├── index.html              # Vite HTML entry
├── vite.config.js
├── package.json
├── package-lock.json
├── firebase.json
├── .github
│   └── workflows
│       ├── firebase-hosting-pull-request.yml   # PR preview deploy
│       └── firebase-hosting-merge.yml          # live deploy on main
├── public
│   ├── _redirects
│   ├── favicon.ico
│   ├── favicon.png
│   ├── favicon512.png
│   ├── manifest.json
│   └── robots.txt
├── src
│   ├── App.css
│   ├── App.js
│   ├── assets/
│   ├── components/
│   │   ├── Fade/           # scroll fade (react-reveal replacement)
│   │   ├── About/
│   │   ├── Achievement/
│   │   ├── BackToTop/
│   │   ├── Blog/
│   │   ├── Contacts/
│   │   ├── Education/
│   │   ├── Experience/
│   │   ├── Footer/
│   │   ├── Landing/
│   │   ├── Navbar/
│   │   ├── Projects/
│   │   ├── Services/
│   │   ├── Skills/
│   │   ├── Testimonials/
│   │   └── index.js
│   ├── contexts/
│   │   └── ThemeContext.js
│   ├── data/               # portfolio content
│   ├── pages/
│   ├── theme/
│   ├── utils/
│   │   ├── makeStyles.js   # Emotion-based makeStyles helper
│   │   ├── ScrollToTop.js
│   │   └── skillsImage.js
│   ├── firebase.js
│   ├── index.css
│   └── index.js
└── build/                  # production output (npm run build)
```

## Usage :joystick

### Customize your details for each component in `src/data` [folder](https://github.com/lrangelc/developer-portfolio/tree/master/src/data)

Eg:

```javascript
export const headerData = {
  name: '-- YOUR NAME --',
  title: '-- YOUR TITLE --',
  desciption: '-- DESCRIPTION --',
  image: '-- IMAGE --',
  resumePdf: '',
};

// You can also import image and PDF from assets as shown below

import resume from '../assets/pdf/Luis_Rangel-Resume.pdf';
import profileImg from '../assets/png/profileImg';

export const headerData = {
  name: '-- YOUR NAME --',
  title: '-- YOUR TITLE --',
  desciption: '-- DESCRIPTION --',
  image: profileImg,
  resumePdf: resume,
};
```

#### Data for each component is divided into respective files

> Set website theme in [`src/data/themeData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/themeData.js) and choose your favourite font from [`src/App.css`](https://github.com/lrangelc/developer-portfolio/blob/master/src/App.css)
>
> About You - [`src/data/aboutData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/aboutData.js)
>
> Education details - [`src/data/educationData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/educationData.js)
>
> Enter your Projects - [`src/data/projectsData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/projectsData.js)
>
> Add your Skills - [`src/data/skillsData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/skillsData.js)
>
> Experience - [`src/data/experienceData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/experienceData.js)
>
> Achievements - [`src/data/achievementData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/achievementData.js)
>
> Services - [`src/data/servicesData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/servicesData.js)
>
> Testimonials - [`src/data/testimonialsData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/testimonialsData.js)
>
> Your Blogs and Articles - [`src/data/blogData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/blogData.js)
>
> Contact Details - [`src/data/contactsData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/contactsData.js)
>
> Social Media Profiles - [`src/data/contactsData.js`](https://github.com/lrangelc/developer-portfolio/blob/master/src/data/socialsData.js)

```javascript
// EXAMPLE
export const educationData = [
  {
    id: 1,
    institution: '-- INSTITUTION NAME --',
    course: '-- COURSE NAME --',
    startYear: '2017',
    endYear: '2019',
  },
  //
];
```

### Instructions and format for each section can be found inside the data files

## Setting Up Contacts form :envelope_with_arrow

> Follow these [instructions](https://github.com/lrangelc/developer-portfolio/wiki/Contacts) to connect contacts form with Google Sheet

## Hosting :globe_with_meridians

## Netlify

|                Site                 |                                                     Docs                                                     |                          Demo                          |
| :---------------------------------: | :----------------------------------------------------------------------------------------------------------: | :----------------------------------------------------: |
| [Netlify](https://www.netlify.com/) | [3 ways to deploy React apps to Netlify](https://blog.logrocket.com/3-ways-to-deploy-react-apps-to-netlify/) | [Youtube](https://www.youtube.com/watch?v=sGBdp9r2GSg) |

## Firebase

|                         Site                         |                                                           Docs                                                           |                          Demo                          |
| :--------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------: |
| [Firebase](https://firebase.google.com/docs/hosting) | [Deploy a React App with Firebase](https://medium.com/swlh/how-to-deploy-a-react-app-with-firebase-hosting-98063c5bf425) | [Youtube](https://www.youtube.com/watch?v=1wZw7RvXPRU) |

## Heroku

|               Site                |                                                                    Docs                                                                     |                          Demo                          |
| :-------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------: |
| [Heroku](https://www.heroku.com/) | [Deploying React App on Heroku from GitHub](https://medium.com/make-it-heady/deploying-create-react-app-on-heroku-from-github-49447561f670) | [Youtube](https://www.youtube.com/watch?v=dn4mmfbletg) |

## Github Pages

|                   Site                    |                                                     Docs                                                      |                  Demo                   |
| :---------------------------------------: | :-----------------------------------------------------------------------------------------------------------: | :-------------------------------------: |
| [GitHub Pages](https://pages.github.com/) | [Deploying a Vite app on GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages) | [Youtube](https://youtu.be/F8s4Ng-re0E) |

## SEO :spider

### Search engine optimization (SEO) is the process of improving the quality and quantity of website traffic to a website or a web page from search engines

### Add the below code snippet to root `index.html` with your site info. This step is not mandatory

```html
<meta name="description" content="--- SITE DESCRIPTION ---" />
<meta property="og:image" content="--- YOUR IMAGE ---" />
<meta property="og:site_name" content="--- YOUR NAME ---" />
<meta property="og:title" content="--- YOUR NAME ---" />
<meta property="og:url" content="--- YOUR SITE URL ---" />
<meta property="og:type" content="website" />
<meta property="og:description" content="--- SITE DESCRIPTION ---" />
<meta property="og:locale" content="---  ---" />
<meta property="og:image" content="--- YOUR IMAGE ---" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<meta itemprop="name" content="--- YOUR NAME ---" />
<meta itemprop="url" content="--- YOUR SITE URL ---" />
<meta itemprop="description" content="--- SITE DESCRIPTION ---" />
<meta itemprop="thumbnailUrl" content="" />
<link rel="image_src" href="--- YOUR IMAGE ---" />
<meta itemprop="image" content="--- YOUR IMAGE ---" />

<meta name="twitter:site" content="@--- YOUR TWITTER USERNAME ---" />
<meta name="twitter:creator" content="@--- YOUR TWITTER USERNAME ---" />
<meta name="twitter:url" content="--- YOUR SITE URL ---" />
<meta name="twitter:title" content="--- YOUR NAME ---" />
<meta name="twitter:description" content="--- SITE DESCRIPTION ---" />
<meta name="twitter:image" content="--- YOUR IMAGE ---" />
<meta name="twitter:card" content="summary" />
```

## Packages Used :package

| Package | Role |
| :------ | :--- |
| react / react-dom | UI (React 19) |
| vite / @vitejs/plugin-react | Dev server & production build |
| @mui/material / @mui/icons-material | UI components & icons |
| @emotion/react / @emotion/styled / @emotion/css | MUI styling + `makeStyles` helper |
| react-router-dom / react-router-hash-link | Routing & hash links |
| firebase | Firestore data |
| @emailjs/browser | Contact form |
| react-helmet-async (v3) | Document head / SEO titles |
| react-fast-marquee | Skills marquee |
| react-icons | Icon set |
| react-slick / slick-carousel | Testimonials slider |
| validator | Email validation |
| web-vitals | Performance metrics |

## APIs Used :world_map

- [SheetDB](https://sheetdb.io/)

## Fonts and Images :performing_arts

## Illustrations

- [Icons8](https://icons8.com/illustrations/styles)
- [SVG Porn](https://svgporn.com/)

## Icons

- [MUI Icons](https://mui.com/material-ui/material-icons/)
- [React Icons](https://react-icons.github.io/react-icons/)

## Fonts

- [Poppins](https://fonts.google.com/specimen/Poppins)
- [Montserrat](https://fonts.google.com/specimen/Montserrat)
- [Raleway](https://fonts.google.com/specimen/Raleway)
- [Big Shoulders Text](https://fonts.google.com/specimen/Big+Shoulders+Text)
- [Bestermind](https://www.dafont.com/bestermind.font)
- [Roboto](https://fonts.google.com/specimen/Roboto)

## Upcoming Features :construction

- Light/Dark theme toggle
- More illustrations to choose from
- Achievements and Awards section
- More fonts to choose from

## Raise an issue for

- Found a bug
- New theme
- Can't find required skill in Skills section
- Add new social media profile
- Add new service
- Add another section
