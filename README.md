# ❤️ So it's a Date ?

A premium, animated, mobile-first website built to ask one very important question:
**"Will you go on a date with me?"**

Dark night sky, aurora glow, floating hearts, a NO button that runs away,
confetti on YES, a date picker, and an email to you (with a one-click
"Add to Google Calendar" link) the moment she confirms.

## Tech

- React 18 + Vite
- Tailwind CSS v4
- Framer Motion (animations)
- React Router, React DatePicker, React Icons, React Confetti
- Web Audio API generative soft piano (no audio file to download)
- Netlify Functions + [Resend](https://resend.com) for the email

## The flow

1. **Landing** — typewriter greeting → "Open My Heart ❤️" (this tap also starts the music, which keeps browser autoplay policies happy)
2. **Proposal** — YES ❤️ / NO 🙈. The NO button escapes on hover and touch, changes its label 10 times, then gives up and fades away
3. **YES** — confetti + heart burst + "You just made me the happiest person ❤️", then auto-advances
4. **Date selection** — pick the day, plus an optional time ("Surprise me…" if she leaves it blank)
5. **Confirmation** — her choices on a screenshot-worthy card with a live countdown, while an email lands in your inbox

Her answer and the date details persist in `localStorage`, so a reload doesn't reset the moment.

## Personalize it

Everything worth changing lives in one file: [`src/config.js`](src/config.js) —
her name, the question, the NO button labels, the celebration message.

## Run locally

```bash
npm install
npm run dev
```

To test the email function locally, use the Netlify CLI instead:

```bash
npm install -g netlify-cli
netlify dev
```

## Email setup (5 minutes, one key)

1. Sign up free at [resend.com](https://resend.com)
2. Create an API key (Dashboard → API Keys)
3. Set these environment variables in Netlify (**Site settings → Environment variables**) or in a local `.env` when using `netlify dev` — see `.env.example`:

| Variable | Value |
| --- | --- |
| `EMAIL_API_KEY` | your Resend API key (`re_…`) |
| `EMAIL_TO` | your email address |
| `EMAIL_FROM` | optional — leave unset to use Resend's test sender |

> No key set? The site still works perfectly — she sees the confirmation page;
> you just don't get the email until you add the key.

The email includes an **Add to Google Calendar** button — a pre-filled event
link, so there's no Google Cloud project, OAuth, or refresh token to set up.

## Deploy to Netlify

1. Push this folder to a GitHub repo
2. In Netlify: **Add new site → Import an existing project** → pick the repo
3. Build settings are auto-detected from `netlify.toml` (build `npm run build`, publish `dist`)
4. Add the environment variables above
5. Deploy, then send her the link 💜

## Nice touches included

- Open Graph tags so the link preview looks intriguing on WhatsApp/iMessage
- `prefers-reduced-motion` support
- Route guards (she can't deep-link to `/confirmed` without saying yes)
- A playful toast if she actually manages to tap NO
- A hidden message in the browser console for the curious
- Lazy-loaded routes + vendor chunk splitting for a fast first paint
