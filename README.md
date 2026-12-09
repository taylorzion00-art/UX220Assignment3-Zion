# UX220 Assignment 3: Zion Taylor's portfolio

Live site: https://taylorzion00-art.github.io/UX220Assignment3-Zion/

A one-page portfolio built from my UX220 work, styled with Tailwind CSS to match my Lab 7 vision: a dark page with a faint arch pattern, a pill nav in the centre, a big centred headline and cyan accents.

## What's on the page

| Section | What it shows |
|---|---|
| Home | Who I am, plus a strip of the skills I've used |
| About | How I got into building things, and what I'm working toward |
| Experience | Assignment 2 (Looking back): graded experiences, with a video of my Roblox island |
| Goals | Assignment 1 (Five years from now): four goals and my research comparison |
| Coursework | Screenshots and live links for Assignment 1, Assignment 2, Lab 5 and Test 2 |
| Contact | Email and GitHub |

The nav links jump to each section by its id (`#about`, `#experience`, `#goals`, `#coursework`, `#contact`), and the current section is highlighted as you scroll. `accessibility.html` is a second page with the axe results.

## Tailwind theme

The theme lives in `src/input.css`. Light and dark mode follow the visitor's browser setting (`prefers-color-scheme`), which is how Tailwind's `dark:` variant works by default.

| Token | Light mode | Dark mode |
|---|---|---|
| Page background | `paper` #F3F5F7 | `night` #0B0E11 |
| Cards | `card` #FFFFFF | `panel` #1C1C1F |
| Main text | `ink` #0E1318 | `snow` #F3F6F8 |
| Secondary text | `slate` #4B5561 | `fog` #A7AFB8 |
| Accent | `cyan-deep` #006A90 for text, `cyan` #19C3F5 for fills | `cyan` #19C3F5 |

The font is Sora from Google Fonts.

To rebuild the CSS after editing classes:

```bash
npm install
npm run build
```

## Accessibility

I checked both pages with axe-core 4.14.1 in light and dark mode, at 1440px and 390px wide: 0 violations in every check. The screenshots are in `assets/img/axe/`, and `accessibility.html` explains what was fixed and what was checked by hand.
