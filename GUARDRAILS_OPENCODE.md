# Directivas de Seguridad y Guardrails para OpenCode (DeepSeek 4.1)

> **Protocolo Estricto de Ejecución sin Alucinaciones ni "Efecto Manta Corta"**  
> Este documento debe ser respetado por cualquier modelo o agente de IA que opere sobre el repositorio `Friduchas-Academy`.

---

## 1. ¿Qué es el "Efecto Manta Corta" y cómo evitarlo absolutamente?

El "efecto manta corta" ocurre cuando un LLM, al intentar resolver una instrucción específica (ej. *"crea la slide 21"* o *"corrige el color en la slide 10"*), realiza una de las siguientes acciones destructivas:
1. **Truncamiento masivo:** Sobrescribe `public/slides_data.js` dejando solo la diapositiva en la que está trabajando y borrando las 20 diapositivas anteriores con comentarios como `// ... (resto de slides iguales)`.
2. **Degradación de código adyacente:** Modifica estilos globales en `public/index.html` para arreglar un detalle en una slide, rompiendo la alineación de las otras 19 slides.
3. **Pérdida de contexto de diseño:** Aplica un estilo genérico o introduce un ampersand `&` porque "olvidó" las directivas de las slides anteriores.

### Reglas Mandatorias de Edición:
- **EDICIÓN QUIRÚRGICA / ATÓMICA:** Usa siempre herramientas de reemplazo de fragmentos exactos (`edit_file` o parches limpios). **NUNCA** reescribas el archivo `public/slides_data.js` desde cero a menos que se te ordene explícitamente una reestructuración global.
- **INTEGRIDAD DE LA COLECCIÓN:** El array `window.slideDefinitions` en `public/slides_data.js` contiene actualmente **20 diapositivas numeradas del '01' al '20'**. Cuando se añada la slide 21, las slides 01 a 20 deben permanecer intactas, con sus funciones `render()` completas y sin truncar.
- **NUNCA USAR COMENTARIOS DE OMITIDO:** Jamás uses `/* slides 01 a 19 se mantienen igual */` dentro de un archivo ejecutable. Si tocas el archivo, todo el código funcional previo debe quedar 100% operativo.

---

## 2. Prevención de Alucinaciones

### A. Alucinación de Rutas e Imágenes:
- **PROHIBIDO inventar nombres de archivo** en `public/img/` (como `dermografo_real.png`, `modelo_rubia.jpg` o `icon_needle.svg`).
- Antes de vincular una imagen en cualquier slide, consulta el inventario en [PROJECT_CONTEXT.md](file:///Users/carlosalberto/Friduchas-Academy/PROJECT_CONTEXT.md#L68-L95) o ejecuta un listado del directorio `public/img/`.
- Si necesitas un diagrama técnico y no existe imagen, impleméntalo mediante un SVG vectorial en línea limpio (como se hizo con las agujas en la Slide 19).

### B. Alucinación de Dependencias (NPM / JS):
- El visor web funciona con Vanilla JavaScript y Tailwind CSS cargado por CDN en `public/index.html`.
- No intentes importar librerías externas (como `framer-motion`, `gsap`, `lucide-react` o paquetes React) dentro de `public/slides_data.js`.
- No añadas dependencias a `package.json` a menos que sea estrictamente necesario para el compilador backend y el usuario lo apruebe.

### C. Alucinación de Idioma y Gramática:
- El contenido de todas las diapositivas debe ser **100% en Italiano Profesional y Clínico**.
- No mezclar español ni inglés en los textos de las slides (excepto términos técnicos universales de la industria como *Lip Blush*, *Powder Brows*, *Stroke*, *Round Liner*, *Ghost Phase*, *Touch-up*).
- Cuidar la concordancia anatómica y el tono de Giulia (*«La pelle è un organo vivente»*, *«Il pigmento deve alloggiare nel derma papillare»*).

---

## 3. Protocolo de Verificación Post-Edición

Cada vez que DeepSeek 4.1 realice un cambio en `public/slides_data.js` o en los scripts del proyecto, debe ejecutar mental o directamente este checklist:

```bash
# 1. Comprobar que no hay errores de sintaxis en slides_data.js
node -e 'require("./public/slides_data.js");' 2>/dev/null || node -e '
  const fs = require("fs");
  const vm = require("vm");
  const code = fs.readFileSync("public/slides_data.js", "utf8");
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(code, context);
  console.log("Slides cargadas con éxito:", context.window.slideDefinitions.length);
'

# 2. Comprobar que no se introdujo ningún ampersand no deseado
node -e '
  const fs = require("fs");
  const content = fs.readFileSync("public/slides_data.js", "utf8");
  const matches = content.split("\n").filter((l, i) => {
    const c = l.replace(/&(nbsp|bull|gt|lt|quot|[a-z]grave|[a-z]acute);/gi, "");
    return c.includes("&") || l.includes("&amp;");
  });
  if (matches.length > 0) {
    console.error("ALERTA: Se detectaron ampersands no permitidos:", matches);
    process.exit(1);
  } else {
    console.log("VERIFICADO: Cero ampersands.");
  }
'
```

---

## 4. Estructura Exacta para Añadir una Nueva Diapositiva

Al crear una nueva diapositiva en `public/slides_data.js`, añadirla al final de `window.slideDefinitions` respetando esta estructura:

```javascript
  {
    num: '21',
    cat: 'SLIDE 21 (REF) — CONTAMINAZIONE CROCIATA',
    title: 'La contaminazione crociata',
    desc: 'Protocollo clinico di prevenzione dei vettori di contagio e utilizzo dei DPI.',
    thumb: 'img/slide03_clean_model.jpg',
    refCrop: 'ref_crops/ref_slide_01.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <!-- Header Meta -->
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">SICUREZZA E IGIENE CLINICA</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">21</strong></p>
            </div>

            <!-- Main Content Area (16:9 Canvas Safe) -->
            <div class="flex w-full flex-grow items-center my-auto z-10 gap-8">
              <!-- Columna izquierda o contenido -->
            </div>

            <!-- Footer Meta -->
            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">MODULO 1 &bull; FOUNDATION</p>
            </div>
          </div>`
  }
```
