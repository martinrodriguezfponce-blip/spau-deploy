import { CONFIG } from './_config.js';
import {
  clean, entriesFor, isDate, newId, newToken, notify, readEntry, removeEntry, saveEntry, send, serviceById, slotProblem, toHHMM, toMin,
} from './_lib.js';

// POST   /api/reservas  {servicio, fecha, hora, nombre, telefono, email, notas, lang}
// DELETE /api/reservas  {fecha, id, token}   (anulación por el cliente)
export default async function handler(req, res) {
  try {
    if (req.method === 'POST') return await create(req, res);
    if (req.method === 'DELETE') return await cancel(req, res);
    return send(res, 405, { error: 'method' });
  } catch (e) {
    console.error(e);
    return send(res, 500, { error: 'storage' });
  }
}

async function create(req, res) {
  const b = req.body || {};
  if (b.website) return send(res, 200, { ok: true }); // trampa anti-bots
  const svc = serviceById(b.servicio);
  const nombre = clean(b.nombre, 80);
  const telefono = clean(b.telefono, 30);
  const email = clean(b.email, 120);
  const notas = clean(b.notas, 500);
  const lang = ['es', 'ca', 'en', 'fr'].includes(b.lang) ? b.lang : 'es';
  if (!svc || !isDate(b.fecha) || !/^\d{2}:\d{2}$/.test(b.hora || '')) return send(res, 400, { error: 'params' });
  if (nombre.length < 2 || telefono.replace(/\D/g, '').length < 9) return send(res, 400, { error: 'contact' });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: 'email' });

  const start = toMin(b.hora);
  const entries = await entriesFor(b.fecha);
  const problem = slotProblem(b.fecha, start, svc.min, entries);
  if (problem) return send(res, 409, { error: problem });

  const id = newId();
  const token = newToken();
  const data = {
    id, token, kind: 'c', servicio: svc.id, servicioNombre: svc.name[0], duracion: svc.min,
    fecha: b.fecha, hora: b.hora, nombre, telefono, email, notas, lang, creada: new Date().toISOString(),
  };
  const saved = await saveEntry({ date: b.fecha, start, dur: svc.min, kind: 'c', id }, data);
  if (!saved.ok) return send(res, 409, { error: 'taken' });

  const fin = toHHMM(start + svc.min);
  await notify({
    subject: `Nueva reserva: ${svc.name[0]} · ${b.fecha} ${b.hora}`,
    text: `${nombre} ha reservado ${svc.name[0]} (${svc.min} min)\n` +
      `Día: ${b.fecha} de ${b.hora} a ${fin}\nTeléfono: ${telefono}\nEmail: ${email || '-'}\nNotas: ${notas || '-'}\n\n` +
      `Ver todas las reservas: https://${req.headers.host}/admin`,
  });
  return send(res, 201, { ok: true, id, token, fecha: b.fecha, hora: b.hora, fin, servicio: svc.id, whatsapp: CONFIG.whatsapp });
}

async function cancel(req, res) {
  const b = req.body || {};
  if (!isDate(b.fecha) || typeof b.id !== 'string' || typeof b.token !== 'string') return send(res, 400, { error: 'params' });
  const entry = (await entriesFor(b.fecha)).find((e) => e.id === b.id && e.kind === 'c');
  if (!entry) return send(res, 404, { error: 'notfound' });
  const data = await readEntry(entry.pathname);
  if (!data || data.token !== b.token) return send(res, 404, { error: 'notfound' });
  await removeEntry(entry.pathname);
  await notify({
    subject: `Reserva anulada: ${data.servicioNombre} · ${data.fecha} ${data.hora}`,
    text: `${data.nombre} (${data.telefono}) ha anulado su cita de ${data.servicioNombre} del ${data.fecha} a las ${data.hora}.`,
  });
  return send(res, 200, { ok: true });
}
