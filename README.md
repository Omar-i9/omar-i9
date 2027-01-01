# Omarr — Personal Portfolio

A lightweight, static Arabic/English portfolio built with HTML, CSS, and browser JavaScript. It has no framework, package manager, bundler, or server-side runtime requirement.

## Run the website

Open `index.html` in a modern browser, or publish the repository with GitHub Pages. All local styles, scripts, icons, and project images use paths relative to the project root. The Google Fonts stylesheet and GitHub profile image are optional external enhancements; system-font and profile-letter fallbacks remain available if either cannot load.

## Project structure

```text
index.html
README.md
assets/
  favicon.png
  apple-touch-icon.png
  icons/
    gaming/
    social/
  images/
app/
  language-controller.js
  profile-photo.js
  main.js
components/
  gaming-grid.js
  project-drawer.js
  projects-grid.js
  projects/showcase.js
  social-grid.js
data/
  projects/
  social/
  translations/
features/
  ambient/
  feedback/
  scenes/
  sharing/
  feedback.js
  scene-engine.js
  sharing.js
  snow-wind.js
styles/
  ambient/
  cards/
  drawer/
  responsive/
  scenes/
  tokens.css
  hero.css
  ambient.css
  cards.css
  drawer.css
  scenes.css
  responsive.css
  index.css
```

## How the files are connected

`index.html` is the only page entry point. It loads the classic JavaScript files with ordered `defer` scripts: data first, then features, components, and finally application initialization. This order is intentional and keeps the site compatible with direct `file://` opening without JavaScript module-origin restrictions.

`styles/index.css` is the only stylesheet linked by the page. It imports the style groups in cascade order. The short files `ambient.css`, `cards.css`, `drawer.css`, `scenes.css`, and `responsive.css` are grouping entry points; the actual rules remain organized in their corresponding subfolders.

## Editing content

- Edit TAAMEN in `data/projects/taamen.js`.
- Edit the second project in `data/projects/project-two.js`.
- To add a project, create its data file, load that file before `data/projects/index.js` in `index.html`, then register the object in `data/projects/index.js`.
- Social accounts and game IDs are maintained separately under `data/social/`.
- Arabic and English strings are maintained under `data/translations/`.
- Local images and icons belong under `assets/`.

## Motion and performance

The two snow canvases and their original particle counts are preserved. The renderer uses a lower backing resolution suited to soft snow, pauses while the tab is hidden, and responds to pointer movement and pointer presses. Scene focus and card spotlight effects are kept, while expensive blur work during scrolling and language transitions has been removed or reduced.
