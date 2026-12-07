# Bakore Dynamics — Website V3

A standalone, static corporate website. No build pipeline, paid API, external font, tracker, or JavaScript framework is required.

## Preview

Extract this archive and open `index.html` in a browser, or serve the folder locally with `python -m http.server 8080` and visit `http://localhost:8080`. The separate single-file preview includes an inline privacy dialog; the deployable source uses `privacy.html`.

## Design and interaction

- Navy / white / periwinkle palette, revised optical spacing and typography, a consistent grid and responsive layouts.
- Original SVG network illustration with animated signal particles and differentiated agent icons.
- Entrance animations, scroll-triggered reveals, active navigation, reading progress and button/card interactions.
- Pause/resume motion and operating-system reduced-motion preference. Static content remains readable if JavaScript is disabled.
- Browser-only Shortlist demonstration with explicit approval and export of fictional evidence. No live model, server calls, or candidate uploads.

## Verification

Chromium tests on the bundled preview: 1440, 1024, 768, 390 and 320 px widths; horizontal overflow, script errors, demo rankings and export, motion controls, mobile menu and reduced-motion behavior. Scroll reveal, motion resume, moving particles and privacy dialog also checked. Cross-browser testing and a production hosting check remain outstanding.

## Deployment

This archive is the proposed V3 website, not a live deployment. Use a dedicated company hosting repository; `CNAME` specifies `bakoredynamics.tech`. Verify control of hosting, custom-domain HTTPS, and the public email mailbox before launch. Do not alter email DNS records or deploy private Agentic Factory components. The site distinguishes development-stage concepts from commercial products and does not claim completed robotics capability.
