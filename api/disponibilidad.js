import { CONFIG, CATEGORIES, SERVICES } from './_config.js';
import { entriesFor, freeSlots, isDate, nowLocal, openingFor, send, serviceById } from './_lib.js';

// GET /api/disponibilidad                      -> servicios y reglas
// GET /api/disponibilidad?fecha=YYYY-MM-DD&servicio=id -> horas libres
export default async function handler(req, res) {
  if (req.method !== 'GET') return send(res, 405, { error: 'method' });
  const { fecha, servicio } = req.query;
  if (!fecha) {
    return send(res, 200, {
      today: nowLocal().date,
      maxDaysAhead: CONFIG.maxDaysAhead,
      whatsapp: CONFIG.whatsapp,
      categories: CATEGORIES,
      services: SERVICES,
      closedWeekdays: Object.entries(CONFIG.hours).filter(([, v]) => !v).map(([k]) => Number(k)),
      closedDates: CONFIG.closedDates,
    });
  }
  const svc = serviceById(servicio);
  if (!isDate(fecha) || !svc) return send(res, 400, { error: 'params' });
  if (!openingFor(fecha)) return send(res, 200, { fecha, slots: [] });
  try {
    const entries = await entriesFor(fecha);
    return send(res, 200, { fecha, slots: freeSlots(fecha, svc.min, entries) });
  } catch (e) {
    console.error(e);
    return send(res, 500, { error: 'storage' });
  }
}
