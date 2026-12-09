// Server-only Notion access for the public /events pages.
// Privacy rules (see roadmap):
//  - Only rows with Public checked are ever queried.
//  - Only public fields are read: never "My Take", the full notes, or the LinkedIn draft.
//  - The token lives in the NOTION_TOKEN environment variable on Vercel, never in code.
import 'server-only';

const NOTION_VERSION = '2025-09-03';
const EVENTS_DATA_SOURCE = '431cdb3d-f59d-81cf-b91f-000bfdfe38c5';
export const REVALIDATE_SECONDS = 300;

const PUBLIC_FIELDS = ['Event', 'Date', 'Host', 'Type', 'Topics', 'Key Takeaways', 'Link'];

async function notion(path, init = {}) {
  const token = process.env.NOTION_TOKEN;
  if (!token) return null;
  const res = await fetch(`https://api.notion.com/v1${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json',
      ...(init.headers || {})
    },
    next: { revalidate: REVALIDATE_SECONDS }
  });
  if (!res.ok) throw new Error(`Notion ${res.status} on ${path}`);
  return res.json();
}

const text = rt => (rt || []).map(t => t.plain_text).join('');

// Keep only the public fields from a Notion page.
function toEvent(page) {
  const p = page.properties || {};
  const pick = name => p[name];
  return {
    id: page.id.replace(/-/g, ''),
    title: text(pick('Event')?.title),
    date: pick('Date')?.date?.start || null,
    host: text(pick('Host')?.rich_text),
    type: pick('Type')?.select?.name || null,
    topics: (pick('Topics')?.multi_select || []).map(o => o.name),
    takeaways: text(pick('Key Takeaways')?.rich_text),
    link: /^https:\/\//.test(pick('Link')?.url || '') ? pick('Link').url : null
  };
}

export function notionConfigured() {
  return Boolean(process.env.NOTION_TOKEN);
}

export async function getPublicEvents() {
  const results = [];
  let cursor;
  for (let i = 0; i < 5; i++) {
    const body = {
      filter: { property: 'Public', checkbox: { equals: true } },
      sorts: [{ property: 'Date', direction: 'descending' }],
      page_size: 100
    };
    if (cursor) body.start_cursor = cursor;
    const data = await notion(`/data_sources/${EVENTS_DATA_SOURCE}/query`, { method: 'POST', body: JSON.stringify(body) });
    if (!data) return [];
    results.push(...data.results);
    if (!data.has_more) break;
    cursor = data.next_cursor;
  }
  return results.map(toEvent);
}

export async function getPublicEvent(id) {
  if (!/^[0-9a-f]{32}$/i.test(id)) return null;
  const events = await getPublicEvents();
  return events.find(e => e.id === id) || null;
}

// Read only the "Write-up draft" section of the page body.
// Everything before it (the private notes) and from "LinkedIn post draft" on is skipped.
export async function getWriteup(id) {
  const blocks = [];
  let cursor;
  for (let i = 0; i < 10; i++) {
    const q = cursor ? `?page_size=100&start_cursor=${cursor}` : '?page_size=100';
    const data = await notion(`/blocks/${id}/children${q}`);
    if (!data) return [];
    blocks.push(...data.results);
    if (!data.has_more) break;
    cursor = data.next_cursor;
  }
  const heading = b => ['heading_1', 'heading_2', 'heading_3'].includes(b.type) ? text(b[b.type].rich_text).trim().toLowerCase() : null;
  const start = blocks.findIndex(b => heading(b) === 'write-up draft');
  if (start < 0) return [];
  const out = [];
  for (const b of blocks.slice(start + 1)) {
    const h = heading(b);
    if (h && h.startsWith('linkedin post')) break;
    if (b.type === 'divider') continue;
    const rt = b[b.type]?.rich_text;
    if (!rt) continue;
    out.push({
      type: b.type,
      runs: rt.map(t => ({ text: t.plain_text, bold: !!t.annotations?.bold, italic: !!t.annotations?.italic, href: /^https:\/\//.test(t.href || '') ? t.href : null }))
    });
  }
  return out;
}
