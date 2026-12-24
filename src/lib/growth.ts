import { inr } from './format';

export const channels = ['Website', 'SEO', 'Social', 'Ads', 'WhatsApp'] as const;
export const stages = [
  ['visits', 'Visits', '#237ff5'], ['engaged', 'Engaged', '#6ab4ff'],
  ['leads', 'Leads', '#29c7a6'], ['customers', 'Customers', '#89ebd7'],
] as const;
export type Channel = typeof channels[number];
export type View = Channel | 'Overview';
export type Metric = 'visits' | 'leads' | 'rate' | 'revenue';
export type Totals = { visits: number; engaged: number; leads: number; customers: number; revenue: number };
export type Row = Totals & { day: number; channel: Channel };
export type Daily = Totals & { day: number };
export type Visit = { at: number; channel: Channel; city: string; action: string; stage: keyof Totals };
export type Demo = { at: number; rows: Row[]; recent: Visit[] };

const DAY = 86400000;
const STEP = 5000;
const istDay = (at: number) => Math.floor((at + 19800000) / DAY);
const dateFormatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const timeFormatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Kolkata' });
export const dateLabel = (day: number) => dateFormatter.format(day * DAY);
export const isoDate = (day: number) => new Date(day * DAY).toISOString().slice(0, 10);
export const timeLabel = (at: number) => timeFormatter.format(at);
export const count = (n: number) => Math.round(n).toLocaleString('en-IN');
export const percent = (n: number, total: number) => total ? 100 * n / total : 0;
export const metricValue = (row: Totals, key: Metric) => key === 'rate' ? percent(row.leads, row.visits) : row[key];
export const formatMetric = (n: number, key: Metric) => key === 'rate' ? `${n.toFixed(2)}%` : key === 'revenue' ? inr(Math.round(n * 100) / 100) : count(n);
export const compact = (n: number) => {
  const [div, suffix] = n >= 1e7 ? [1e7, 'Cr'] : n >= 1e5 ? [1e5, 'L'] : n >= 1000 ? [1000, 'K'] : [1, ''];
  return `${Math.round(n * 10 / div) / 10}${suffix}`;
};

const empty = (): Totals => ({ visits: 0, engaged: 0, leads: 0, customers: 0, revenue: 0 });
function add<T extends Totals>(target: T, row: Totals): T {
  target.visits += row.visits;
  target.engaged += row.engaged;
  target.leads += row.leads;
  target.customers += row.customers;
  target.revenue = Math.round((target.revenue + row.revenue) * 100) / 100;
  return target;
}

// All panels use the same daily rows, including the preceding comparison window.
export function getReport(rows: Row[], view: View, days: number) {
  const end = rows[rows.length - 1].day;
  const start = end - days + 1;
  const timeline: Daily[] = Array.from({ length: days * 2 }, (_, i) => ({ ...empty(), day: start - days + i }));
  const mix = channels.map(channel => ({ channel, ...empty() }));
  const selected: Row[] = [];
  for (const row of rows) {
    if (row.day < start - days) continue;
    if (row.day >= start) add(mix[channels.indexOf(row.channel)], row);
    if (view !== 'Overview' && row.channel !== view) continue;
    add(timeline[row.day - start + days], row);
    if (row.day >= start) selected.push(row);
  }
  const current = timeline.slice(days);
  const previous = timeline.slice(0, days);
  return { start, end, selected, current, previous, mix, totals: current.reduce(add, empty()), prior: previous.reduce(add, empty()) };
}
export type Report = ReturnType<typeof getReport>;

// Fictional campaign history for the public demo. Imported account rows are never mixed with it.
const traffic = [
  920, 880, 1150, 980, 1270, 1100, 910, 1150, 1240, 1200, 990, 1220, 1510, 1360, 1010,
  1210, 1250, 1420, 1320, 1170, 1280, 1370, 1630, 1430, 1290, 1460, 1580, 1370, 1540, 1690,
  1050, 1240, 1190, 1510, 1410, 1160, 1290, 1540, 1850, 1620, 1450, 1510, 1820, 2050, 1810,
  1600, 1720, 1910, 1770, 1590, 1820, 2130, 2340, 2020, 1800, 2030, 2200, 2100, 2250, 2510,
];
const weights = [0.35, 0.26, 0.18, 0.13, 0.08];
const cities = ['Lucknow', 'Raebareli', 'Delhi', 'Kanpur', 'Mumbai', 'Prayagraj', 'Noida', 'Bengaluru'];
const noise = (index: number) => {
  const n = Math.sin(index * 73.56 + 0.6) * 14253.434;
  return n - Math.floor(n);
};
function sampleRows(end: number) {
  const rows: Row[] = [];
  for (let age = 179; age >= 0; age--) {
    const base = traffic[59 - age] ?? (1440 - 3.1 * age) * (0.74 + noise(age) * 0.46);
    channels.forEach((channel, i) => {
      const seed = age * 11 + i;
      const visits = Math.round(base * weights[i] * (0.84 + noise(seed) * 0.32));
      const engaged = Math.round(visits * (0.53 + noise(seed + 13) * 0.25));
      const leads = Math.round(visits * [0.032, 0.045, 0.035, 0.057, 0.092][i] * (0.63 + 0.67 * noise(seed + 18) + (age < 30 ? 0.15 : 0)));
      const customers = Math.round(leads * (0.11 + noise(seed + 7) * 0.14));
      const revenue = customers * (1450 + Math.round(noise(seed + 23) * 48) * 25);
      rows.push({ day: end - age, channel, visits, engaged, leads, customers, revenue });
    });
  }
  return rows;
}

export function advanceDemo(old?: Demo, now = Date.now()): Demo {
  const at = Math.floor(now / STEP) * STEP;
  const day = istDay(at);
  if (old && istDay(old.at) !== day) old = undefined;
  if (old?.at === at) return old;
  const rows = old ? old.rows.slice() : sampleRows(day);
  const recent = old ? old.recent.filter(v => at - v.at < 300000) : [];
  const first = Math.max(at - 295000, old ? old.at + STEP : 0);
  for (let t = first; t <= at; t += STEP) {
    const slot = t / STEP;
    const entries = noise(slot + 3) > 0.69 ? 2 : 1;
    for (let j = 0; j < entries; j++) {
      const seed = slot * 2 + j;
      const n = noise(seed);
      const i = n < .35 ? 0 : n < .61 ? 1 : n < .79 ? 2 : n < .92 ? 3 : 4;
      const channel = channels[i];
      const eventTime = t - (entries - 1 - j) * 1200;
      const idx = rows.length - channels.length * (1 + day - istDay(eventTime)) + i;
      const score = noise(seed + 101);
      const sale = score > 0.975;
      const lead = score > 0.89;
      const engaged = score > 0.32;
      const value = sale ? 1500 + Math.floor(noise(seed + 20) * 20) * 100 : 0;
      const city = cities[Math.floor(noise(seed + 68) ** 1.5 * cities.length)];
      const action = sale ? `New sale · ${inr(value)}` : lead ? 'New enquiry' : engaged ? ['Pricing page viewed', 'Organic search visit', 'Profile link clicked', 'Campaign click', 'Chat opened'][i] : 'New visitor';
      rows[idx] = add({ ...rows[idx] }, { visits: 1, engaged: +engaged, leads: +lead, customers: +sale, revenue: value });
      recent.unshift({ at: eventTime, channel, city, action, stage: sale ? 'customers' : lead ? 'leads' : engaged ? 'engaged' : 'visits' });
    }
  }
  return { at, rows, recent };
}

const fields = ['date', 'channel', 'visits', 'engaged', 'leads', 'customers', 'revenue'];
export function saveCSV(rows: Row[], name: string) {
  const lines = rows.map(r => [isoDate(r.day), r.channel, r.visits, r.engaged, r.leads, r.customers, r.revenue, metricValue(r, 'rate').toFixed(2)].join(','));
  const data = new Blob([[fields.join(',') + ',conversion_pct', ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(data);
  const a = document.createElement('a');
  a.href = url;
  a.download = `growkaroo-${name}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

export function readCSV(text: string): Row[] {
  const [header, ...lines] = text.trim().split(/\r?\n/);
  const cells = (s: string) => s.split(',').map(cell => cell.trim().replace(/^"|"$/g, ''));
  const names = cells(header.toLowerCase());
  const order = fields.map(k => names.indexOf(k));
  if (order.includes(-1)) throw new Error(`Required columns: ${fields.join(', ')}.`);
  const seen = new Set<string>();
  const rows: Row[] = [];
  for (const [i, line] of lines.entries()) {
    if (!line.trim()) continue;
    const values = cells(line);
    const [date, name, ...amounts] = order.map(index => values[index] || '');
    const day = Date.parse(date) / DAY;
    const channel = channels.find(c => c.toLowerCase() === name.toLowerCase());
    const row = `Row ${i + 2}: `;
    if (values.length !== names.length) throw new Error(row + 'Check the column count and remove commas from numbers.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isInteger(day) || isoDate(day) !== date) throw new Error(row + 'Use a valid YYYY-MM-DD date.');
    if (!channel) throw new Error(row + `Use a channel from ${channels.join(', ')}.`);
    if (seen.has(date + channel)) throw new Error(row + 'Only one row per date and channel is allowed.');
    seen.add(date + channel);
    if (amounts.some((s, j) => !(j === 4 ? /^\d{1,11}(\.\d{1,2})?$/ : /^\d{1,9}$/).test(s))) throw new Error(row + 'Use non-negative counts and revenue in rupees without commas.');
    const [visits, engaged, leads, customers, revenue] = amounts.map(Number);
    if (visits < engaged || engaged < leads || leads < customers) throw new Error(row + 'The counts must follow visits ≥ engaged ≥ leads ≥ customers.');
    rows.push({ day, channel, visits, engaged, leads, customers, revenue });
  }
  if (!rows.length) throw new Error('Add at least one daily record below the header.');
  return rows.sort((a, b) => a.day - b.day);
}
