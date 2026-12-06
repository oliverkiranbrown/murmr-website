# Murmr — Website

The marketing and waitlist site for [Murmr](https://murmr.coop): a non-profit, co-op owned social platform built around real-world connection.

## Part of Murmr

- [murmr-mobile-app](https://github.com/oliverkiranbrown/murmr-mobile-app) — the Flutter + Matrix client this site promotes and collects a waitlist for
- [murmr-ess-backend](https://github.com/oliverkiranbrown/murmr-ess-backend) — the Matrix homeserver the app runs against

The mobile app isn't published yet, so this site is Murmr's public face, and the waitlist is the launch list.

## About

Murmr is social media that actually wants to get you off your phone. Instead of farming your attention and data, it removes the friction from seeing friends and family in real life — hangs, events, drop-ins, catchup calls. No algorithmic feeds. No ads. No creepy billionaires.

This site is a scroll-snapping pitch deck that explains what Murmr is, why it exists, and lets people join the alpha waiting list.

## Stack

- **Next.js 15** (App Router, Server Actions)
- **Tailwind CSS v4**
- **Neon** (Postgres) for waitlist signups
- Custom scroll-snap slide system with dot navigation

## Project structure

```
app/
  page.tsx              # Home — composes the 7-slide layout
  layout.tsx            # Root layout, logo, favicon, global meta
  globals.css           # Tailwind + custom fonts + theme tokens
  actions/
    join_waitlist.ts    # Server action — writes to Neon DB

components/
  slides/
    SlideContainer.tsx  # Fixed full-viewport scroll-snap container
    Slide.tsx           # Individual snap slide (handles overflow + scroll reset)
    SlideNav.tsx        # Fixed dot nav + progress bar
    useSlideInView.ts   # IntersectionObserver hook for slide-in animations
  sections/
    HeroSlide.tsx       # Slide 1 — title, tagline, features, CTA
    ProblemSlide.tsx    # Slide 2 — Big Tech is broken
    SolutionSlide.tsx   # Slide 3 — Introducing Murmr
    CommunitiesSlide.tsx# Slide 4 — Phase 2: community features (coming soon)
    DifferenceSlide.tsx # Slide 5 — How Murmr is different
    WhyMurmrSlide.tsx   # Slide 6 — Why the name "Murmr"?
    WaitlistSlide.tsx   # Slide 7 — Waitlist + co-op signup form
  HomeLink.tsx          # Logo — scrolls to top on home, navigates elsewhere
  footer.tsx            # Footer (pinned inside WaitlistSlide)
  sections/
    ShareSection.tsx    # Copy link / WhatsApp / Instagram share buttons

public/
  fonts/                # SpaceMono, HedvigLettersSans, HedvigLettersSerif
  *.svg                 # Illustration assets
  murmuration.jpg       # Hero photo for WhyMurmr slide
```

## Getting started

```bash
npm install
```

Create a `.env.local` with your Neon connection string:

```
DATABASE_URL=postgres://...
```

Run the Neon migration to add co-op fields to the leads table:

```sql
ALTER TABLE leads
  ADD COLUMN coop_interest BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN motivation TEXT;
```

Then start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

The site is deployed to a self-hosted VPS. Build with:

```bash
npm run build
npm start
```

Ensure `DATABASE_URL` is set in the server environment.

## Letting synapse speak to this web app

To allow this site to view the content of rooms flagged for public RSVPs by a user, we host a Hookshot bot on our Synapse server. This bot has permissions to read and write state events. 

>[!warning] Must think through implications of public access before a full release. User must be made clear of risks of location / invitee data being publically avalible online. 

Generate your `HOOKSHOT_AS_TOKEN` via

```bash
kubectl get secret ess-generated -n ess \
	-o jsonpath='{.data.HOOKSHOT_REGISTRATION}' | base64 --decode
```

Add this to `.env`. 

We also need a `SYNAPSE_ADMIN_TOKEN`. To generate this, head to `admin.murmr.coop` and provision yourself a token. Paste this into `.env`.
