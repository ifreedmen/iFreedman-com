# IF-FOH-CONTRAST-001 — Institutional contrast and interface standard

Founder principle: dark buttons/text on light backgrounds; light buttons/text on dark backgrounds. On saturated brand surfaces, calculate the foreground contrast rather than assume.

## Implemented on review PR #32
- `web/assets/contrast.js`: standalone sRGB/WCAG 2.x relative luminance, contrast ratio, opaque color validation, automatic light/dark text selection; no runtime dependencies.
- `web/assets/showroom.js`: live color-choice demo and source catalog controls.
- `web/assets/site.css`: paper surfaces use dark text and actions; dark surfaces use light text/actions; visible focus rings and 44px targets.
- `contrast.test.cjs`: tests standard ratios, opposite surfaces, brand palettes, malformed values, and low-contrast failures.

Text normal >=4.5:1, large text and relevant UI boundaries >=3:1. The suggested 85% prediction success is a Founder hypothesis, not a measured result. Full WCAG audit, gradient/opacity compositing and assistive-technology checks remain pending. Never advertise accessibility certification until independently verified.

## Public software showroom
Contains only **public** repositories with evidence-labeled descriptions. Private-source manifest, account credentials, investment material and the rights ledger must stay in private institutional storage. `simpler-grants-gov` originates in HHS open source and is not original iFreedmen IP. An old `ifreedmen-net/docs/STATUS.md` contains unverified uptime and SOC2 claims; those are not accepted evidence.

## Guardrails
No merge or deploy approval is implied. No production integration, WordPress installation, host disk allocation, software purchase, or provider API calls occurred.
