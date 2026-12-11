# Friduchas Academy — Master PMU

Sistema didáctico y visual de alta definición para el curso profesional de Dermopigmentación (PMU) de **Friduchas Academy**, impartido por Giulia.

## Documentación y Guías para Agentes de Código (OpenCode / DeepSeek 4.1)

- 📘 [PROJECT_CONTEXT.md](file:///Users/carlosalberto/Friduchas-Academy/PROJECT_CONTEXT.md) — Visión general, arquitectura, estado de avance (Slides 01 a 20 listas) e inventario de imágenes en `public/img/`.
- 🎨 [DESIGN_SYSTEM.md](file:///Users/carlosalberto/Friduchas-Academy/DESIGN_SYSTEM.md) — Paleta de color, tipografía editorial, layouts y reglas estrictas de Taste (prohibición de `&`, formato 16:9).
- ✨ [CRAFT_AND_SKILLS.md](file:///Users/carlosalberto/Friduchas-Academy/CRAFT_AND_SKILLS.md) — Directivas maestras de craft codificadas: Emil Kowalski (micro-interacciones, curvas `ease-out`, `:active { scale(0.97) }`) + Taste (anti-slop, descender clearance) + Impeccable (autoridad visual, WCAG AA).
- 🛡️ [GUARDRAILS_OPENCODE.md](file:///Users/carlosalberto/Friduchas-Academy/GUARDRAILS_OPENCODE.md) — Protocolo de seguridad contra alucinaciones y prevención del "efecto manta corta" (cero truncamiento de slides).
- 📋 [PROMPT_TEMPLATE.md](file:///Users/carlosalberto/Friduchas-Academy/PROMPT_TEMPLATE.md) — Mensaje estándar para copiar y pegar en OpenCode junto con cada petición.

## Características

- **Diseño Editorial 1:1:** Tipografía editorial con *Playfair Display* y *Plus Jakarta Sans*, respetando proporciones, jerarquía y espaciados de la referencia.
- **Visor Interactivo Localhost:** Visor completo en HTML5/CSS accesible en `http://localhost:3000` con vista de presentación, cuadrícula 3×3 y comparador lado a lado con la referencia.
- **Activos en Alta Resolución:** Ilustración médica 3D de capas de la piel, micrografías celulares procesadas con máscara alfa antialiased y fotografía editorial de modas.
- **Generación PPTX:** Exportador automático de presentaciones PowerPoint en 16:9 con `pptxgenjs`.

## Ejecución Local

1. Iniciar el servidor local:
   ```bash
   node scripts/serve.js
   ```
2. Abrir en el navegador: [http://localhost:3000](http://localhost:3000)

3. Generar presentación PPTX:
   ```bash
   node scripts/generate_sample.js
   ```
