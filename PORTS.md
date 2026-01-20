# Asignación de puertos y rutas

Referencia rápida para los servicios que corren detrás de Nginx en este host.

| Proyecto / Servicio              | Tipo        | Puerto local | Ruta / dominio                           | Cómo arrancar (dev)                          |
|----------------------------------|-------------|--------------|-------------------------------------------|----------------------------------------------|
| Landing page (`landing_page`)    | Next.js     | 3020         | `/` (matiastrapaglia.space)               | `./start_all.sh` o `npm run dev`             |
| IoT dashboard (`esp32_sign/full_stack`) | Next.js frontend | 3000 | `/iot/`                                   | `scripts/frontend_start.sh` o `scripts/start_all.sh` |
| IoT backend (`esp32_sign/full_stack`)   | Express API | 3001 | `/iot/api/` y `/api/` (fallback)          | `scripts/backend_start.sh` o `scripts/start_all.sh`  |
| Status page (`status_page`)      | Flask       | 3010         | `/status/`                                | `scripts/start_all.sh` (usa `backend_start.sh`)      |
| Game (externo)                   | Next.js     | 3005         | `/game/`                                  | n/a (ya configurado en Nginx)                |
| Game API (externo)               | API         | 3006         | `/game/api/`                              | n/a                                          |
| FileBrowser                      | Contenedor  | 3050         | `/transfer/`                              | n/a                                          |

Notas:
- Nginx (`/etc/nginx/sites-available/matiastrapaglia_iot.conf`) enruta cada path a su puerto correspondiente. El sitio habilitado actual es `matiastrapaglia_iot.conf`.
- Los scripts `start_all.sh` de cada proyecto matan procesos previos en su puerto antes de iniciar.
- Mantener libres los puertos listados para evitar colisiones. Si se necesita cambiar alguno, actualizar tanto los scripts de arranque como la configuración de Nginx y recargar (`sudo nginx -t && sudo systemctl reload nginx`).
