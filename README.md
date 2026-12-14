# Spau Altafulla · web

Sitio estático publicado en Vercel (spau-altafulla.vercel.app).

- Raíz: lo que se despliega (`index.html` ES, `ca.html`, `en.html`, `fr.html`, `img/`, `vercel.json`).
- `src/index.html`: página fuente en castellano.
- `src/i18n/`: traducciones (`tr.py`) y el script que genera los cuatro idiomas (`build_i18n.py`).

Precio de la oferta de Navidad: constante `XMAS_PRICE` en el `<script>` de la página (vacía = "Precio especial").
