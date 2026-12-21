# Implementation and verification

## Application

Next.js App Router, TypeScript, Tailwind CSS, Bun, GSAP with ScrollTrigger, Motion for React, and Lucide React. The display font is Barlow Condensed and the body font is DM Sans. Fonts and images are served from the project. The visual identity is a proposed monochrome wordmark with an amber accent inspired by the existing black-and-white company profile logo.

## Pages

- Home, About, Services, Gallery, Request a Quote, Contact
- General transport, Building materials, Tobago deliveries
- Custom service route uses Next.js static parameters

## Motion and interaction

- Cinematic image-scale and staggered hero entrance, gentle scroll-linked parallax
- ScrollTrigger image and content reveals
- Scroll-controlled conceptual route with moving flatbed illustration and rotating wheels
- Motion for React menu, gallery transitions and staged quote flow
- Gallery photo filters, modal navigation, keyboard controls and original source links
- Three-step quote request with validation, service-specific fields, review and demo confirmation. Form state stays in the page and is cleared after completion. No enquiry is sent.

## Verification

Performed 21 December 2026 against the production build.

| Check | Result |
|---|---|
| `bun run typecheck` | Passed |
| `bun run lint` | Passed |
| `bun run build` | Passed, all nine public pages generated |
| `bun run test` | 5 passed (Chromium) |
| Desktop/mobile visual inspection | Completed at 1440×960 and 390×844 |
| Responsive overflow, navigation, modal | Verified at 360, 390, 768, 1024 and 1440 widths |
| Quote form | Validation, conditional fields, back/review, confirmation, no POST request |
| Animation | Route progress and reduced-motion behavior verified |

One tablet overflow issue was identified by the first browser run, corrected, and the complete suite passed on the final run.

## Before public launch

Confirm the business name, logo artwork, service details and capacities, geographic boundaries, operating hours, address, email, WhatsApp, Facebook URL, booking terms, availability and permission to use the existing photographs. Replace generated images with approved photography as appropriate. Approve the final copy and branding. Any live enquiry collection, domain setup or deployment requires separate authorization and implementation.
