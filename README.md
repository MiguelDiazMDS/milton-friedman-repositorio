# Milton Friedman — Guía visual de sus ideas fundamentales

Monografía editorial interactiva y guía de referencia rápida dedicada a las principales teorías económicas y al estilo dialéctico de **Milton Friedman (1912–2006)**, Premio Nobel de Economía (1976) y referente de la Escuela de Chicago.

Diseñada con una arquitectura **HTML, CSS y JavaScript vanilla modular** sin frameworks ni pasos de compilación, lista para servirse directamente en **GitHub Pages**.

- **Web desplegada:** https://migueldiazmds.github.io/milton-friedman-repositorio/

## Contenidos principales

1. **Portada y mapa visual inicial:** introducción concisa al autor y acceso directo a los cinco pilares.
2. **El maestro de la comunicación y la dialéctica:** tres claves de su método argumentativo (*intenciones frente a resultados*, *cambio de marco con una pregunta directa* y *ejemplos concretos frente a abstracciones*) junto a cuatro citas célebres contextualizadas.
3. **Los 5 pilares fundamentales** (con anatomía didáctica uniforme: idea en una frase, explicación directa, módulo visual/interactivo, ejemplo cotidiano y matiz clave):
   - **I. La matriz de las cuatro formas de gastar el dinero** (*Libertad de elegir*, 1980) — matriz 2×2 interactiva con indicadores en vivo de incentivo a ahorrar y a exigir calidad.
   - **II. La Doctrina Friedman** (*The New York Times Magazine*, 1970) — esquema visual *Principal (Accionistas) → Agente (Directivo)*.
   - **III. Teoría cuantitativa del dinero y Monetarismo** (*Una historia monetaria de los Estados Unidos*, 1963) — simulador interactivo de $M \cdot V = P \cdot Q$ con deslizador de oferta monetaria, escenarios y cesta de poder adquisitivo.
   - **IV. Libertad económica como base de la libertad política** (*Capitalismo y libertad*, 1962) — comparativa estructural entre poder concentrado y poder separado.
   - **V. El cheque escolar (*School Vouchers*)** (*The Role of Government in Education*, 1955) — diagrama de flujo comparativo entre financiación cautiva y elección familiar.
4. **La dialéctica de Friedman en acción:** acordeón interactivo con 4 debates clásicos estructurados en *El giro dialéctico* y *El argumento económico*.
5. **Otros hitos clave de su legado:** renta permanente, impuesto negativo sobre la renta (NIT), tasa natural de desempleo y curva de Phillips, tipos de cambio flexibles y abolición del servicio militar obligatorio.
6. **Mapa de conexiones y bibliografía básica:** síntesis visual en torno a tres constantes (*incentivos reales*, *límites al monopolio estatal* y *poder de elección individual*).

## Arquitectura del proyecto

```text
milton-friedman-repositorio/
├── index.html          # Estructura semántica y contenido editorial
├── README.md           # Documentación del proyecto y despliegue
├── assets/
│   ├── icon.svg                      # Monograma editorial (favicon)
│   ├── milton-friedman-portrait.jpg  # Retrato principal (CC0, Wikimedia Commons)
│   └── milton-friedman-1976.jpg      # Retrato en intervención pública de 1976 (Dominio público)
├── css/
│   ├── tokens.css      # Paleta papel/carbón, acentos sobrios, tipografía y espaciados
│   ├── base.css        # Reset ligero, tipografía editorial, navegación fija y accesibilidad
│   └── components.css  # Matriz 2×2, simulador M·V=P·Q, diagramas SVG, acordeón y mapa
└── js/
    ├── data.js         # Datos estructurados (cuadrantes, citas, debates, hitos)
    ├── interactives.js # Lógica de la matriz 2×2, simulador monetario y acordeón dialéctico
    └── main.js         # Inicialización, indicador de sección activa, progreso y menú móvil
```

## Vista previa en local

Al utilizar módulos ES nativos (`<script type="module">`), abre el proyecto mediante cualquier servidor estático local:

```bash
python3 -m http.server 8000
# o con Node.js:
npx serve .
```

Después visita `http://localhost:8000`.

## Créditos de imagen

Retratos de Milton Friedman de dominio público y licencia CC0 procedentes de Wikimedia Commons.
