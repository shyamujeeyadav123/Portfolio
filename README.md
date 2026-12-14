# Shyamujee Yadav — Portfolio

A responsive developer portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide.

## Run locally

```sh
npm install
npm run dev
```

Run the production checks with:

```sh
npm run lint
npm run build
```

## Personalize

Update profile details and social/resume URLs in `src/data/personal.ts`. Set GitHub and LinkedIn to the real profile URLs before those profile links become active. Skills and projects are in `src/data/portfolio.ts`; experience entries are in `src/data/experience.ts`.

## Contact form (Formspree)

The form submits JSON (`name`, `email`, `subject`, and `message`) to the configured endpoint and only shows success after receiving a successful HTTP response.

1. Create a form at [Formspree](https://formspree.io/) and configure its allowed recipient/address there.
2. Copy the form's endpoint from its Formspree setup page.
3. Copy `.env.example` to `.env.local` and replace the placeholder with that endpoint:

```sh
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your_form_id
```

Restart the Vite dev server after changing environment variables. `.env.local` is ignored by Git. Formspree form IDs are public endpoints; never put API secrets in `VITE_` variables. If no endpoint is configured, the form explains how to configure one and offers a direct email link instead.
