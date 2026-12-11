# Frontend Mentor - Bookmark landing page solution

This is a solution to the [Bookmark landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/bookmark-landing-page-5d0b588a9edda32581d29158). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [How the CSS is organised: Tailwind v4 with the design tokens in `@theme`](#how-the-css-is-organised-tailwind-v4-with-the-design-tokens-in-theme)
  - [Tailwind's downsides, and what I did about them](#tailwinds-downsides-and-what-i-did-about-them)
  - [The tabs, the FAQ and the menu](#the-tabs-the-faq-and-the-menu)
  - [The newsletter form](#the-newsletter-form)
  - [Where I changed the design, and why](#where-i-changed-the-design-and-why)
  - [What I learned](#what-i-learned)
  - [What tripped me up](#what-tripped-me-up)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A landing page for a bookmark manager browser extension: hero, a tabbed features section, three download cards, an FAQ accordion, a newsletter form with error states and a footer. Built for Frontend Mentor's Advanced CSS techniques path, whose CSS frameworks article asks for this challenge to be built with a framework. I used Tailwind CSS v4 and wrote every class by hand.

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Receive an error message when the newsletter form is submitted if:
  - The input field is empty
  - The email address is not formatted correctly

### Screenshot

![The Bookmark landing page at desktop width: header, hero with the tablet illustration, and the features tabs](./screenshot.jpg)

<img src="./screenshot-mobile.jpg" alt="The Bookmark landing page on a 375px phone" width="375">

### Links

- Solution URL: [Bookmark landing page in Tailwind v4 with APG tabs and a dialog menu](https://www.frontendmentor.io/solutions/bookmark-landing-page-in-tailwind-v4-with-apg-tabs-and-a-dialog-menu-x-3zCMOehB)
- Repository URL: [github.com/Avi-E-Koenig/bookmark-landing-page](https://github.com/Avi-E-Koenig/bookmark-landing-page)
- Live Site URL: [avi-e-koenig.github.io/bookmark-landing-page](https://avi-e-koenig.github.io/bookmark-landing-page/)

## My process

Colours, the type presets, spacing, radii and shadows come from the Figma file. It has mobile (375px), tablet (768px) and desktop (1440px) frames, an active-states frame for each, the other two tabs and the open menu, and each layout was compared with its frame.

### Built with

- Semantic HTML5: `<header>` with two navs (desktop and the menu dialog), `<main>` with labelled `<section>`s, `<footer>`
- [Tailwind CSS v4](https://tailwindcss.com/) through `@tailwindcss/vite`, configured in CSS (`@theme`, `@utility`), no `tailwind.config.js`
- [Vite](https://vite.dev/) for the dev server and the build
- TypeScript for the menu, the tabs and the form (three small modules)
- A native `<dialog>` for the mobile menu, `<details>`/`<summary>` for the FAQ
- Rubik, self-hosted from Fontsource and bundled by Vite
- Stylelint (`stylelint-config-standard`, taught Tailwind's at-rules), Prettier with `prettier-plugin-tailwindcss` for a stable class order
- GitHub Actions to build and deploy `dist/` to GitHub Pages

### Running it locally

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check, then build to dist/
npm run lint:css
```

### How the CSS is organised: Tailwind v4 with the design tokens in `@theme`

Everything lives in one file, `src/style.css`, in three parts:

1. **`@theme`: the design tokens.** Each Figma variable becomes a theme variable, and Tailwind generates the utilities from them: `--color-blue-600` gives `bg-blue-600` and `text-blue-600`, `--text-heading` (with its `--line-height` and `--letter-spacing`) gives `text-heading`. Tailwind's default palette, font sizes and breakpoints are reset with `--color-*: initial` and friends, so only the design's values exist and an off-design colour can't sneak in. The mobile type presets are `-sm` variants (`text-heading-sm md:text-heading`). Breakpoints are the Figma frames: `md` = 48rem (tablet), `lg` = 64rem (desktop layout).
2. **`@utility`: named components.** Where the same bundle of styles repeats, or a piece has states that read badly as utilities, it gets one name: `btn` with `btn-blue` / `btn-grey` / `btn-red`, `tab` and `tab-label`, `feature-media`, `download-card`, `dotted-rule`, `faq-question` / `faq-arrow`, `field` / `field-input` / `field-error`, `nav-link`, `footer-link`, `social-link`, and `wrapper` (the 1110px content column). Because they are `@utility`s, not plain classes, they sit in Tailwind's utilities layer and still take variants (`md:`, `hover:`).
3. **`@layer base`:** the body colours and font, one `:focus-visible` ring for everything, smooth scrolling and the reduced-motion rule.

Layout and one-off spacing stay as utilities in the HTML, so each section's layout can be read where it is used.

Behaviour hooks are `data-` attributes (`data-menu`, `data-tabs`, `data-newsletter`), never classes. State is styled off ARIA (`[aria-selected='true']`, `[aria-invalid='true']`, `details[open]`), so what assistive technology is told and what is shown can't drift apart.

### Tailwind's downsides, and what I did about them

The CSS frameworks article lists three; each had an answer here:

- **Cluttered HTML.** Repeated bundles became named `@utility`s, so a button is `btn btn-blue`, not twelve classes copied six times. Prettier's Tailwind plugin keeps the remaining class lists in one predictable order.
- **No semantic classes.** The `@utility` names are the semantic layer (`download-card`, `faq-question`), and they're documented in one file.
- **Inconsistency without a design system.** Resetting the default theme means only the Figma tokens generate utilities, so `text-gray-500` or `bg-red-500` simply don't exist in this project. One-off geometry (the hero's column width, the pill positions) stays as arbitrary values. A measurement that repeats is a token: after community feedback the section intro width (`max-w-intro`), the feature panels' columns (`--container-feature-art`, `max-w-feature-copy`) and the menu letter-spacing (`tracking-menu`) got names, and a `gap-[7.5rem]` became the scale step `gap-30`. Otherwise an arbitrary value can route around the reset and drift to a near value.

### The tabs, the FAQ and the menu

- **Features tabs** follow the [WAI-ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) with automatic activation: Left/Right arrows (wrapping), Home and End, roving `tabindex` so only the selected tab is a Tab stop, and each panel labelled by its tab. Without JavaScript the tablist stays `hidden` and all three panels show one after another. All three illustrations share one box sized from the Figma frame, and the blue pill behind them is sized in container query units (`cqw`) of that box, so it stays put when the tab changes and scales with the screen.
  The three panels are written out in full in the HTML rather than rendered from data. That repeats the panel structure three times, but it is what makes the no-JS fallback work; with three static panels, keeping them in step costs less than a render function plus a separate fallback.
- **FAQ** is `<details>`/`<summary>`: keyboard, open/closed state for screen readers and a no-JS fallback, with no script. The default marker is replaced by the design's arrow, which turns and goes red when open.
- **Menu**: below 1024px a button opens a `<dialog>` with `showModal()`, so the browser handles the focus trap, Escape and returning focus to the button. The links close it so the page can scroll to the section, and widening to desktop closes it too.

The logo and the social icons are each drawn once as an SVG `<symbol>` and placed with `<use>`. The logo's wordmark uses `currentColor` and the circle and mark read two custom properties, so the same symbol is navy in the header, white in the menu and white with a blue circle in the footer.

### The newsletter form

`novalidate` turns off the browser's bubble so the designed error shows instead; `type="email"` still brings up the email keyboard on phones. On submit, an empty field shows "Whoops, please enter your email" and a malformed one "Whoops, make sure it's an email". `aria-invalid` and `aria-describedby` are set only while an error shows, and focus moves to the field, so the message is read out with it; I left out a live region so it isn't announced twice. After a failed submit the field re-checks as you type. There's no back end and no success design, so a valid submit clears the field.

### Where I changed the design, and why

Each change fixes a measured WCAG AA failure; everything else matches the Figma file.

| Text                                                           | Design               | Ratio  | Built with               | Ratio  |
| -------------------------------------------------------------- | -------------------- | ------ | ------------------------ | ------ |
| Body text, browser versions, placeholder (on white)            | navy at 50%, #9294a2 | 3.01:1 | navy at 65%, **#717586** | 4.57:1 |
| "Get it on Firefox"                                            | grey-600 at 75%      | 3.53:1 | grey-600 at 100%         | 6.23:1 |
| Red text on white (hover, LOGIN), white on red (button, error) | #fa5959              | 3.16:1 | **#cd4949**              | 4.52:1 |

The design red stays where it isn't text: the tab bar, input border, FAQ arrow and error icon (non-text needs 3:1). One known gap: the footer links' hover red on navy is 4.45:1, a hair under 4.5:1. I kept the design colour there because the darker red is worse on navy (3.1:1) and the link is still readable in its normal white state.

### What I learned

**Tailwind v4 is configured in CSS.** `@theme` replaces `tailwind.config.js`, and `@utility` replaces plugins for custom classes. Resetting a namespace with `initial` turned the framework into a design-system guard rather than a default palette.

**`@utility` works with variants and nesting.** A named utility can hold `&:hover`, `@variant md { … }` and even contextual selectors (`details[open] &`), so state styling stays in one place.

**Container units size decoration to its box, not the viewport.** The feature pill's position is a percentage of the illustration's width at every screen size, without a media query per breakpoint.

### What tripped me up

- **A `@media` block inside `@utility` failed Stylelint** (`no-invalid-position-declaration`). Tailwind's own `@variant md { … }` does the same job and lints clean.
- **My screen-size sweep reported every button below the fold as covered.** The page sets `scroll-behavior: smooth`, so the script's `scrollIntoView()` was still animating when it checked what was under each button. Asking for `behavior: 'instant'` fixed the test, not the page.
- **The download cards stretched.** In a grid row the cards grew to the tallest one (the third card's 80px step), which moved the dotted line. `items-start` on the grid keeps each card its own height.

### Checks

- Behaviour tests in Chromium, Firefox and WebKit: tab keys, wrapping and roving tabindex; FAQ with Enter and Space; both form errors, focus on the field, re-checking while typing and clearing on success; the menu opening and closing with Escape (focus back on the button), from a link and on widening to desktop; without JavaScript, all three feature panels.
- axe-core (WCAG 2.2 A/AA and best practices): no violations at 375px, 768px and 1440px, with the menu open, on tab 3 with an FAQ item open, and in the form's error state.
- A sweep from 320px to 1920px in Chromium, Firefox and WebKit, with landscape phones, 200% and 400% zoom and 20px and 32px root fonts: no sideways scroll and no covered links.
- html-validate, Stylelint and `tsc`: no errors.

### Continued development

- Compare this with the same page in plain Sass: Tailwind made layout fast to write, but the stateful pieces (tabs, form) still wanted named CSS.
- Animate the FAQ answers opening with `interpolate-size` once all three engines support it.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose Tailwind v4 with Vite and each change from the design. Claude read the values from the Figma file and drafted the markup, the `@theme` tokens and utilities, the scripts and this README.
- Scripted checks compared the build with the design, ran axe-core and html-validate, ran the behaviour tests and swept screen sizes, zoom and text size in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
