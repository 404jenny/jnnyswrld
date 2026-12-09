# JNNYSWRLD

My personal AI operating system: how I use AI every day and at work.

Notion is the single source of truth. Private tools run as Claude artifacts on live Notion data; this Next.js site is the public window.

## Sections

- **Events** (`/events`): write-ups from AI meetups, demo nights and panels.

## How privacy works

- The site reads Notion with an integration that can see only the Events database.
- It queries only rows with **Public** checked, and only public fields: event, date, type, host, topics, key takeaways and the "Write-up draft" section of the page.
- Private fields (my own take, full notes, the LinkedIn draft) are never requested.
- The Notion token lives in the `NOTION_TOKEN` environment variable on Vercel, never in this repo.

## Stack

Notion · Claude · Next.js · Vercel · GitHub

## Run locally

```bash
npm install
NOTION_TOKEN=your-integration-secret npm run dev
```
