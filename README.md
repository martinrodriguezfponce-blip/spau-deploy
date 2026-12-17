# Spau Altafulla · web

Sitio estático publicado en Vercel (spau-altafulla.vercel.app).

- Raíz: lo que se despliega (`index.html` ES, `ca.html`, `en.html`, `fr.html`, `img/`, `vercel.json`).
- `src/index.html`: página fuente en castellano.
- `src/i18n/`: traducciones (`tr.py`) y el script que genera los cuatro idiomas (`build_i18n.py`).

Precio de la oferta de Navidad: constante `XMAS_PRICE` en el `<script>` de la página (vacía = "Precio especial").

## Reservas online (sin Treatwell)

- `reservar.html` (fuente en `src/reservar.html`, con el logo inyectado): página pública `/reservar` en ES/CA/EN/FR.
- `admin.html` (fuente en `src/admin.html`): agenda privada en `/admin`, con contraseña (`ADMIN_PASSWORD` en Vercel). Permite ver y anular citas, y bloquear horas o apuntar citas que lleguen por teléfono o Treatwell.
- `api/`: funciones de Vercel. `api/_config.js` tiene horario, servicios, duraciones, precios, descanso entre citas, antelación mínima, etc.
- Las citas se guardan en un almacén **Vercel Blob privado** conectado al proyecto (`BLOB_READ_WRITE_TOKEN`).
- Aviso por email opcional: `RESEND_API_KEY` + `NOTIFY_EMAIL` (y `RESEND_FROM` si hay dominio verificado en Resend).
