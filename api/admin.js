import {
  clean, entriesBetween, entriesFor, isAdmin, isDate, newId, nowLocal, openingFor, readEntry, removeEntry, saveEntry, send, overlaps, toMin,
} from './_lib.js';

// Todas las llamadas necesitan la cabecera x-admin-key = ADMIN_PASSWORD.
// GET    /api/admin?desde=YYYY-MM-DD&hasta=YYYY-MM-DD  -> citas y bloqueos con detalle
// POST   /api/admin {fecha, desde, hasta, nota}           -> bloquear un hueco o anotar una cita de fuera (teléfono, Treatwell...)
// DELETE /api/admin {pathname}                            -> borrar una cita o un bloqueo
export default async function handler(req, res) {
  if (!isAdmin(req)) return send(res, 401, { error: 'auth' });
  try {
    if (req.method === 'GET') {
      const today = nowLocal().date;
      const desde = isDate(req.query.desde) ? req.query.desde : today;
      const hasta = isDate(req.query.hasta) ? req.query.hasta : '9999-12-31';
      const entries = await entriesBetween(desde, hasta);
      const items = await Promise.all(entries.slice(0, 300).map(async (e) => {
        const d = await readEntry(e.pathname).catch(() => null);
        if (d) delete d.token;
        return { ...e, ...(d || {}) };
      }));
      return send(res, 200, { today, items });
    }
    if (req.method === 'POST') {
      const b = req.body || {};
      if (!isDate(b.fecha) || !/^\d{2}:\d{2}$/.test(b.desde || '') || !/^\d{2}:\d{2}$/.test(b.hasta || '')) return send(res, 400, { error: 'params' });
      const start = toMin(b.desde);
      const end = toMin(b.hasta);
      if (end <= start) return send(res, 400, { error: 'range' });
      const id = newId();
      const entry = { date: b.fecha, start, dur: end - start, kind: 'm', id };
      const clashes = (await entriesFor(b.fecha)).filter((e) => overlaps(entry, e));
      await saveEntry(entry, { id, kind: 'm', fecha: b.fecha, hora: b.desde, hasta: b.hasta, nota: clean(b.nota, 300), creada: new Date().toISOString() }, { checkConflicts: false });
      return send(res, 201, { ok: true, id, clashes: clashes.length, open: !!openingFor(b.fecha) });
    }
    if (req.method === 'DELETE') {
      const p = (req.body || {}).pathname;
      if (typeof p !== 'string' || !p.startsWith('reservas/') || p.includes('..')) return send(res, 400, { error: 'params' });
      await removeEntry(p);
      return send(res, 200, { ok: true });
    }
    return send(res, 405, { error: 'method' });
  } catch (e) {
    console.error(e);
    return send(res, 500, { error: 'storage' });
  }
}
