// Generated cover art: flat shapes in the post's topic colour, with its type and date.
export const TOPIC_COLORS = {
  'MCP': '#2b59ff',
  'Agents': '#12a150',
  'Security & Auth': '#e5484d',
  'Governance': '#7c5cff',
  'Developer Tools': '#f76b15',
  'Careers & Teams': '#e93d82'
};
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function hash(str) {
  let h = 2166136261;
  for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function parseDate(d) {
  if (!d) return null;
  return new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T12:00:00` : d);
}

export default function Cover({ event, wide = false }) {
  let seed = hash(event.id || event.title) || 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const color = TOPIC_COLORS[event.topics?.[0]] || '#2b59ff';
  const d = parseDate(event.date);
  const shapes = Array.from({ length: 5 }, (_, i) => {
    const x = 380 + rnd() * 420, y = rnd() * 450, r = 60 + rnd() * 170, o = [0.9, 0.55, 0.35, 0.22][i % 4];
    return i % 2
      ? <circle key={i} cx={x} cy={y} r={r} fill={color} fillOpacity={o} />
      : <rect key={i} x={x - r} y={y - r / 2} width={r * 1.6} height={r} rx={r / 2} fill={color} fillOpacity={o} transform={`rotate(${rnd() * 60 - 30} ${x} ${y})`} />;
  });
  return (
    <div className={wide ? 'cover wide' : 'cover'}>
      <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="800" height="450" fill={color} fillOpacity="0.12" />
        {shapes}
        <text x="44" y="300" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="22" fill={color} letterSpacing="2">{(event.type || 'Event').toUpperCase()}</text>
        {d && <text x="40" y="392" fontFamily="'Plus Jakarta Sans', Inter, sans-serif" fontWeight="800" fontSize="76" fill={color}>{`${MON[d.getMonth()]} ${d.getDate()}`}</text>}
      </svg>
    </div>
  );
}
