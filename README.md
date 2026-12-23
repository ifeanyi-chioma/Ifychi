# Chioma & Ifeanyi — Wedding Invitation

A responsive single-page wedding invitation built with React, TypeScript, and Vite.

## Run locally

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Create a production build with `npm run build`.

## Deployment

Set the repository's Pages source to **GitHub Actions** under Settings → Pages. Pushing to `main` then builds the site with Vite and deploys the `dist` directory.

## Invitation details

- Monday, December 28, 2026 at 11:00 AM
- Transpalodec Hotel and Suites, Along Kwale-Ozoro Express Way, Kwale, Delta State
- RSVP: Azuka Ugbeleme — 08064631007
- Dress code: Native wear in red, white, or olive green
- Gallery and hero photography load from the supplied image collection on `vai3.com`.

## Interactions

The cover opens into the invitation, the venue address can be copied, photos open in a keyboard-navigable lightbox, and the countdown updates live toward the wedding date and time. The floating music control plays a gentle synthesized tune using the browser's Web Audio API; it starts only after the visitor taps the control.
