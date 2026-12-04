# Proyecto 02 — Motion & Party Games

- **Estado:** `prototype` (Primer prototipo MVP ya construido)
- **Repositorio:** `https://github.com/GloodBuster/motion-party-games`
- **Ruta en el workspace:** `../motion-party-games`
- **Puertos locales:** `https://localhost:5173` (Host TV/PC), `https://localhost:5174` (Mando móvil), `http://127.0.0.1:3001` (Signaling Server)
- **Categoría:** Gaming / WebRTC / Sensores Móviles

---

## 1. Visión del Proyecto

Plataforma web de **juegos sociales y de movimiento** al estilo *Wii Sports / Jackbox*, donde la pantalla principal corre en el PC o TV y cada jugador usa **su propio teléfono móvil como controlador** escaneando un código QR — sin instalar ninguna app nativa.

---

## 2. Estado Actual del Prototipo

Ya existe un monorepo funcional (`pnpm`) con el primer minijuego **Bolos 3D (MVP)**:
- **`apps/host-web`:** Escena 3D de bolos (Three.js + física Rapier3D), audio, código QR para unirse, puntuación oficial y panel de telemetría IMU en vivo.
- **`apps/controller-mobile`:** Mando web móvil que lee sensores IMU a 60Hz (`DeviceMotionEvent`), mantiene la pantalla encendida (`Screen Wake Lock`), feedback háptico y un simulador en PC para pruebas sin móvil.
- **`apps/signaling-server`:** Salas por código/QR, señalización WebRTC P2P de baja latencia y fallback automático por WebSocket.
- **`packages/shared`:** Protocolo compartido, filtro de gravedad, detector de swing y motor de puntuación.

---

## 3. Próximos Pasos (cuando retomemos este repo)

1. **Despliegue público e integración con GloodBuster Hub:**
   - Desplegar `host-web` y `controller-mobile` en HTTPS real (necesario para sensores IMU en iOS/Android sin certificados autofirmados) y `signaling-server` en un servicio WebSocket (Render / Fly.io / Railway).
   - Conectar la URL de producción en `portfolio-hub/src/data/projects.ts`.
2. **Pulido de experiencia en Bolos 3D:**
   - Calibración más intuitiva del swing, soporte multijugador por turnos más pulido y mejoras visuales/sonoras.
3. **Expansión a Party Games (multi-juego):**
   - Menú lobby de juegos dentro de la plataforma y nuevos minijuegos que aprovechen el teléfono como mando (ej. dardos, tenis, minigolf, trivia/reacción).
