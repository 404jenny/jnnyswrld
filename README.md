# JNNYTRNG

My portfolio as an AI builder focused on AI solutions and enablement. Live at **[jnnytrng.vercel.app](https://jnnytrng.vercel.app)**.

## What's on the site

- **Project pages with live demos**, each rebuilt with fictional data so nothing confidential leaves work:
  - `/rag`: a role-aware SharePoint agent, the one I shipped company-wide at work. Switch who's signed in to see the answers change, edit access settings, and run the leak tests.
  - `/bids`: the Bid Opportunity Reviewer. It reads a sample inbox, filters out the noise, and ranks bids with advice for the sales manager. Includes a scoring rubric and a 10-bid eval.
  - `/news`: AI Talk, my AI news feed.
  - `/command`: jnnyswrld, the planner I run my life from.
  - `/prep`: Interview Coach, a rehearsal app for STAR stories.
- **Work history** written as release notes, plus skills and a short "why I do this".
- **A chatbot** that answers questions about my work in my own words. It's scripted keyword matching, not an AI model, so its answers are always accurate.
- **Events** (`/events`): write-ups from AI meetups, published from Notion.

## How it's built

- Next.js on Vercel. Each demo is a standalone HTML page in `public/*-demo/` that runs entirely in the browser.
- Site content lives in `lib/portfolio.js`; the chatbot's answers live in `lib/chatbot.js`.
- I build with Claude and learn by working through the code until I understand it.

## Privacy

- The Events page reads Notion through an integration that can see only the Events database, and only rows marked **Public**. Private fields are never requested.
- The Notion token lives in the `NOTION_TOKEN` environment variable on Vercel, never in this repo.
- Demos use fictional companies, people and data.

## Run locally

```bash
npm install
npm run dev
```

Add `NOTION_TOKEN=your-integration-secret` to load event write-ups locally.
