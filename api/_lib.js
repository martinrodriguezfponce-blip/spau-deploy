import { list, put, del, get } from '@vercel/blob';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { CONFIG, SERVICES } from './_config.js';

export const PREFIX = 'reservas/';
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PATH_RE = /^reservas\/(\d{4}-\d{2}-\d{2})\/(\d{2})(\d{2})_(\d+)_([cm])_([A-Za-z0-9]+)\.json$/;

export const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
export const toHHMM = (min) => String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0');
const dayNumber = (date) => { const [y, m, d] = date.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 86400000); };
export const isDate = (s) => typeof s === 'string' && DATE_RE.test(s) && !Number.isNaN(dayNumber(s));
export const serviceById = (id) => SERVICES.find((s) => s.id === id);

// Fecha y minuto actuales en Altafulla.
export function nowLocal() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: CONFIG.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date()).map((p) => [p.type, p.value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, min: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function openingFor(date) {
  if (CONFIG.closedDates.includes(date)) return null;
  const [y, m, d] = date.split('-').map(Number);
  const h = CONFIG.hours[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return h ? [toMin(h[0]), toMin(h[1])] : null;
}

export function parsePath(pathname) {
  const m = PATH_RE.exec(pathname);
  if (!m) return null;
  const start = Number(m[2]) * 60 + Number(m[3]);
  return { date: m[1], start, dur: Number(m[4]), kind: m[5], id: m[6], pathname };
}

async function listAll(prefix) {
  const out = [];
  let cursor;
  do {
    const r = await list({ prefix, cursor, limit: 1000 });
    out.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out;
}

// Citas y bloqueos de un día (solo con el nombre del archivo, sin abrirlo).
export async function entriesFor(date) {
  const blobs = await listAll(PREFIX + date + '/');
  return blobs.map((b) => {
    const e = parsePath(b.pathname);
    return e && { ...e, uploadedAt: new Date(b.uploadedAt).getTime() };
  }).filter(Boolean);
}

export async function entriesBetween(from, to) {
  const blobs = await listAll(PREFIX);
  return blobs.map((b) => parsePath(b.pathname)).filter((e) => e && e.date >= from && e.date <= to)
    .sort((a, b) => (a.date + toHHMM(a.start)).localeCompare(b.date + toHHMM(b.start)));
}

export async function readEntry(pathname) {
  const r = await get(pathname, { access: 'private' });
  if (!r || r.statusCode !== 200) return null;
  return JSON.parse(await new Response(r.stream).text());
}

export const overlaps = (a, b) => {
  const buf = CONFIG.bufferMinutes;
  return a.start < b.start + b.dur + buf && b.start < a.start + a.dur + buf;
};

// ¿Se puede empezar a esta hora? (horario, antelación, solapes)
export function slotProblem(date, start, dur, entries) {
  const open = openingFor(date);
  if (!open) return 'closed';
  if (start < open[0] || start + dur > open[1]) return 'hours';
  const now = nowLocal();
  const diff = dayNumber(date) - dayNumber(now.date);
  if (diff < 0 || diff > CONFIG.maxDaysAhead) return 'range';
  if (diff * 1440 + start < now.min + CONFIG.minNoticeHours * 60) return 'notice';
  const busy = entries.filter((e) => overlaps({ start, dur }, e)).length;
  if (busy >= CONFIG.capacity) return 'taken';
  return null;
}

export function freeSlots(date, dur, entries) {
  const open = openingFor(date);
  if (!open) return [];
  const out = [];
  for (let s = open[0]; s + dur <= open[1]; s += CONFIG.stepMinutes) {
    if (!slotProblem(date, s, dur, entries)) out.push(toHHMM(s));
  }
  return out;
}

export const newId = () => randomBytes(6).toString('base64url').replace(/[-_]/g, 'x');
export const newToken = () => randomBytes(18).toString('base64url');

export function entryPath(date, start, dur, kind, id) {
  const hhmm = toHHMM(start).replace(':', '');
  return `${PREFIX}${date}/${hhmm}_${dur}_${kind}_${id}.json`;
}

// Guarda la entrada y comprueba que nadie haya cogido el mismo hueco a la vez.
export async function saveEntry(entry, data, { checkConflicts = true } = {}) {
  const pathname = entryPath(entry.date, entry.start, entry.dur, entry.kind, entry.id);
  await put(pathname, JSON.stringify(data), { access: 'private', contentType: 'application/json', addRandomSuffix: false });
  if (!checkConflicts) return { ok: true, pathname };
  const all = await entriesFor(entry.date);
  const mine = all.find((e) => e.id === entry.id);
  const rivals = all.filter((e) => e.id !== entry.id && overlaps(entry, e));
  const ahead = rivals.filter((e) => !mine || e.uploadedAt < mine.uploadedAt || (e.uploadedAt === mine.uploadedAt && e.id < entry.id));
  if (ahead.length >= CONFIG.capacity) {
    await del(pathname);
    return { ok: false };
  }
  return { ok: true, pathname };
}

export const removeEntry = (pathname) => del(pathname);

export function isAdmin(req) {
  const pass = process.env.ADMIN_PASSWORD;
  const given = req.headers['x-admin-key'];
  if (!pass || typeof given !== 'string') return false;
  const h = (s) => createHash('sha256').update(s).digest();
  return timingSafeEqual(h(pass), h(given));
}

export function send(res, status, body) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(body);
}

export const clean = (v, max = 200) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max) : '');

// Aviso por email (opcional): necesita RESEND_API_KEY y NOTIFY_EMAIL en Vercel.
export async function notify({ subject, text, to }) {
  const key = process.env.RESEND_API_KEY;
  const dest = to || process.env.NOTIFY_EMAIL;
  if (!key || !dest) return false;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.RESEND_FROM || 'Spau Reservas <onboarding@resend.dev>', to: [dest], subject, text }),
    });
    return r.ok;
  } catch {
    return false;
  }
}
