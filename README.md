# Zaragoza City Guide

A tourist guide website about Zaragoza (Spain), made for the Web Design (ITWe) course.

**Authors:** Javier Villanueva & Ivan Espiau

**GitHub:** https://github.com/Jajajavi2203/web-design-project

## How to open the site

Open `compressed/index.html` (or `uncompressed/index.html` for the animated version). 
The site is plain HTML, CSS and JavaScript.

## Two versions of the site

| Folder | What it is | Size |
|---|---|---|
| `compressed/` | The site uploaded to the university information system (limit 10 MB). The home-page hero is a photo. | ≈ 4 MB |
| `uncompressed/` | The same site, but the home-page hero is the full animated GIF | ≈ 30 MB |

The only difference is the home-page hero, in two files:

| File | `compressed/` | `uncompressed/` |
|---|---|---|
| `css/hero.css` | the photo `img/hero/zaragoza-hero.jpg` (1900 × 1069 px, 0.26 MB) | the animated GIF, with the photo behind it while it loads |
| `img/video_landing_page.gif` | – (not needed) | animated, 1152 × 648 px, 127 frames, 25.5 MB |

All other HTML, CSS, JavaScript and images are identical. 

## Folder structure

```
compressed/               The site (photo hero, for the upload)
  index.html              Home
  history.html            History
  sights.html             Sights (+ sight-pilar.html, sight-aljaferia.html)
  events.html             Events and calendar
  services.html           Sleep, eat, getting around
  contact.html            Contact and form
  css/common.css          Styles shared by every page
  css/<page>.css          Styles for one page or section
  css/hero.css            Home-page hero picture (differs between the two folders)
  css/print.css           Print styles
  js/main.js              Mobile menu, local navigation, events filter, contact form
  img/                    Photos
uncompressed/             Same site with the animated home-page GIF
README.md                 This file
```
