# Idea 04 — Anime AR Techniques (Jutsu / Domain Hand Tracking)

- **Estado:** `idea` *(en pausa hasta contar con cámara para pruebas cómodas en PC, aunque también funcionará en móvil vía HTTPS)*
- **Repo futuro sugerido:** `GloodBuster/anime-ar-jutsu`
- **Dominio objetivo sugerido:** `https://ar.gloodbuster.dev` *(o `jutsu.gloodbuster.dev`)*
- **Puerto local reservado:** `5179`
- **Categoría:** Realidad Aumentada / Computer Vision / Shaders & Entretenimiento

---

## 1. Visión

Aplicación web de **Realidad Aumentada 100% client-side** (funciona en navegador de PC y móvil) que detecta las manos en tiempo real con la cámara y permite **invocar, fusionar y lanzar técnicas icónicas de anime** con gestos reales, efectos visuales con shaders/partículas, *screen shake* y audio reactivo.

Inspirada en el filtro de Gojo Satoru (*Jujutsu Kaisen*): levantar un dedo crea **Rojo**, levantar el segundo crea **Azul**, al juntarlos se fusionan en **Hollow Purple (Morado)** y al empujar/abrir la mano se dispara hacia la pantalla.

---

## 2. Catálogo de Técnicas Propuestas

Priorizar **4–5 técnicas muy pulidas** (VFX + audio + respuesta táctil/visual) antes que muchas simples:

1. **Gojo — Hollow Purple (Jujutsu Kaisen):**
   - 1 dedo (o mano izq.) → **Rojo** 🔴
   - 2 dedos (o mano der.) → **Azul** 🔵
   - Acercar puntas/palmas → fusión con rayos en **Morado (Hollow Purple)** 🟣
   - Empuje hacia cámara / flick → disparo con onda expansiva, aberración cromática y *screen shake*.
2. **Gojo — Unlimited Void (Expansión de Dominio):**
   - Gesto de dedos cruzados (índice + medio 🤞) → usar **Selfie Segmentation** para recortar a la persona al frente y reemplazar el fondo real por el dominio cósmico.
3. **Naruto — Rasengan & Chidori:**
   - Palma abierta hacia arriba → esfera giratoria de espirales azules que crece mientras se mantiene cargando.
   - Mano en garra/palma tensa → rayos eléctricos cian chispeando entre los 5 dedos.
4. **Dragon Ball — Kamehameha:**
   - Ambas manos en copa al costado cargan energía → al empujarlas al frente dispara un rayo gigante hacia la cámara.
5. **Sukuna — Fuga (Flecha de Fuego):**
   - Simular tensar un arco con ambas manos → aparece una flecha de fuego entre las manos y al soltar la mano trasera se dispara.

---

## 3. Modos de Juego y Valor Agregado (Más allá de un filtro)

- **🎬 Modo Sandbox + Grabar Clip (5–15 seg):**
  - Practicar cualquier técnica libremente y grabar video directo desde el canvas compuesto (cámara + VFX + Web Audio) usando `MediaRecorder` con descarga instantánea para compartir en WhatsApp/TikTok/IG.
- **👾 Modo "Caza de Maldiciones" (Mini-juego AR):**
  - Objetivos/maldiciones aparecen flotando sobre el video de la cámara; hay que cargar y lanzar técnicas con las manos para destruirlos en 45 segundos (combos, puntaje y jefe final que requiere *Hollow Purple*).
- **⚡ Modo "Secuencia de Sellos":**
  - Encadenar 3–4 gestos en orden contra reloj para desatar una técnica definitiva.
- **🎙️ Activación opcional Gesto + Voz (`Web Speech API`):**
  - Permitir activar o potenciar la técnica al decir su nombre en voz alta mientras haces la pose (ej. *"Expansión de Dominio"*, *"Hollow Purple"*, *"Kamehameha"*), con soporte opcional para no obligar a usar micrófono.
- **⚔️ Modo Duelo 1v1 (Misma Cámara):**
  - Dividir el cuadro en lado izquierdo y derecho para que dos personas frente a la misma cámara carguen y choquen poderes entre sí (ej. *Hollow Purple* vs. *Kamehameha* con barra de choque en el centro).

---

## 4. Arquitectura y Viabilidad Técnica

- **100% Client-Side ($0 de servidor):** Despliegue estático en Nginx + Dokploy (`*.gloodbuster.dev`), igual que `portfolio-hub` y `chiqui-wrapped`. HTTPS automático con Let's Encrypt (obligatorio para `getUserMedia` en móvil).
- **Computer Vision:** `@mediapipe/tasks-vision`:
  - `HandLandmarker` (21 landmarks 3D por mano, hasta 2 manos, 30–60 FPS vía WASM + WebGL).
  - `ImageSegmenter` (Selfie Segmentation) opcional para el efecto de Expansión de Dominio.
- **VFX & Renderizado:** Three.js + shaders GLSL (esferas de plasma, bloom selectivo, partículas GPU) o Canvas 2D aditivo optimizado para mantener 30–60 FPS en celular.
- **Audio Reactivo:** Web Audio API (sonidos procedurales/samples de carga, zumbido de fusión y *bass drop* al disparar).
- **Consideraciones clave:**
  - Suavizado (*lerp* / filtro exponencial) en landmarks para evitar temblores.
  - Para detectar el gesto de "lanzar", combinar apertura rápida de palma + cambio brusco de área/escala de la mano (no depender solo de `Z` aproximada).

---

## 5. Hoja de Ruta Sugerida

- **Fase 1 (MVP):** Cámara + MediaPipe Hands + **Gojo (Rojo + Azul → Hollow Purple con disparo, partículas, sonido y screen shake)** + **Rasengan** + botón de **Grabar Clip**.
- **Fase 2:** Sumar **Kamehameha**, **Chidori**, **Unlimited Void** con cambio de fondo en tiempo real y activación opcional por **voz (`Web Speech API`)**.
- **Fase 3:** Agregar el **Mini-juego AR de Caza de Maldiciones**, el **Modo Duelo 1v1 en la misma cámara** y anclar la app al Hub de `gloodbuster.dev`.

---

## 6. Referencias Investigadas (Validación del Stack)

- **`m0Corut/jjk-limitless-ar` y `montasirmoyen/domain-expansion`:** Demos web con MediaPipe Hand Landmarker + Three.js para Rojo/Azul/Hollow Purple y Dominios (Unlimited Void / Malevolent Shrine).
- **`natsu90/jjk`:** Referencia de integración combinando gestos de mano + reconocimiento de voz (`Web Speech API`).
- **`MicroClub-USTHB/JutsuHandSigns`:** Referencia de detección de secuencias de sellos ninja con MediaPipe y modo **1v1 PvP** compartiendo la misma webcam.
- **Diferenciador clave de nuestra versión:** Reunir múltiples animes en una sola web app desplegada en vivo (PC + móvil sin instalar nada), con VFX/audio pulidos, grabación de clips y modos jugables.
