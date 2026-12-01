# Calculadora de IMC · Web estática

Proyecto educativo **imc-web**, diseñado para alumnos de Lenguaje de Marcas en FP DAM (Madrid). Es una calculadora del **Índice de Masa Corporal (IMC)** hecha solo con HTML, CSS y JavaScript, sin frameworks, sin servidor y sin dependencias.

![Pantalla principal de la calculadora](images/01-calculadora.png)

## Características

- **Una sola pantalla, sin scroll:** la calculadora ocupa toda la vista y la información adicional se muestra en ventanas modales.
- **Resultado en ventana modal:** el IMC, la categoría y una barra visual aparecen en una modal.
- **Ilustración del resultado:** una figura SVG que cambia según el **grado de peso**, el **sexo** y la **contextura corporal**.
- **Cálculo ajustado** por edad, sexo y contextura (ver [Cómo se calcula](#cómo-se-calcula)).
- **Modales informativas:** "¿Qué es el IMC?", "Categorías" y "Aviso importante".
- **Accesible:** usa el elemento nativo `<dialog>` (cierre con `Esc`, foco controlado), etiquetas `aria` y textos alternativos en la ilustración.
- **Responsive:** el formulario pasa de dos columnas a una en pantallas pequeñas.

## Capturas

### Resultado en ventana modal

La ilustración cambia con el nivel de peso, el sexo y la contextura. Los colores siguen la categoría (azul, verde, amarillo o rojo).

| Peso normal (hombre, contextura mediana) | Sobrepeso (mujer, contextura mediana) |
| :---: | :---: |
| ![Resultado: peso normal](images/02-resultado-normal.png) | ![Resultado: sobrepeso](images/03-resultado-sobrepeso.png) |

### Información adicional

Estas modales se abren desde los botones del encabezado.

| ¿Qué es el IMC? | Categorías según la OMS |
| :---: | :---: |
| ![Modal: qué es el IMC](images/05-que-es.png) | ![Modal: categorías](images/04-categorias.png) |

## Cómo se calcula

```
IMC = peso (kg) / altura (m)²
```

El resultado se clasifica según la OMS, con estos ajustes:

| Factor | Efecto |
| --- | --- |
| **Edad** | Menores de 18: rangos orientativos con aviso pediátrico. Adultos (18-64): rangos estándar OMS. Mayores de 65: rangos más amplios. |
| **Sexo** | En adultos mayores los umbrales difieren entre hombres y mujeres. En adultos se añade una nota informativa para mujeres. |
| **Contextura** | Pequeña: -1 punto en cada umbral. Mediana: sin ajuste. Grande: +1 punto en cada umbral. |

Categorías para adultos (18-64 años), con contextura mediana:

| Categoría | IMC (kg/m²) |
| --- | --- |
| Bajo peso | < 18,5 |
| Peso normal | 18,5 – 24,9 |
| Sobrepeso | 25,0 – 29,9 |
| Obesidad grado I | 30,0 – 34,9 |
| Obesidad grado II | 35,0 – 39,9 |
| Obesidad grado III | ≥ 40,0 |

> **Aviso:** el IMC es un indicador orientativo. No sustituye una consulta médica profesional.

## Estructura del proyecto

```
imc-web/
├── index.html         # Estructura HTML: formulario, modales y footer
├── css/
│   └── styles.css     # Estilos: layout de una pantalla, modales, ilustración
├── js/
│   └── app.js         # Lógica: cálculo, categorías, modales y figura SVG
├── images/            # Capturas de pantalla usadas en este README
├── assets/
│   ├── docs/          # Documentos
│   ├── fonts/         # Fuentes tipográficas
│   ├── icons/         # Iconos
│   └── media/         # Otros recursos multimedia
└── README.md          # Este archivo
```

## ¿Cómo visualizar el proyecto?

1. Descarga o clona el repositorio.
2. Abre `index.html` en tu navegador (doble clic o arrastrándolo).

Si prefieres usar un servidor local:

```bash
python3 -m http.server 8000
# Abre http://localhost:8000
```

## Conceptos que se practican

- **HTML:** formularios con validación nativa, `<dialog>` para ventanas modales, `<figure>`, `<table>` y atributos `aria`.
- **CSS:** variables CSS, Flexbox, Grid, `::backdrop`, diseño responsive y layout de una sola pantalla con `100dvh`.
- **JavaScript:** eventos del DOM, funciones de clasificación y generación de SVG dinámico.

## Ejercicio propuesto

1. Analiza el código fuente de cada archivo.
2. Cambia los colores en las variables de `:root` de `styles.css`.
3. Añade una modal nueva (por ejemplo, "Consejos de salud") con otro botón en el encabezado.
4. Modifica `crearSvgFigura()` en `app.js` para añadir un accesorio o una pose distinta.
5. Documenta tus cambios en este README.

## Recursos útiles

- [MDN Web Docs](https://developer.mozilla.org/es/)
- [MDN: elemento `<dialog>`](https://developer.mozilla.org/es/docs/Web/HTML/Element/dialog)
- [W3Schools HTML](https://www.w3schools.com/html/)
- [W3Schools CSS](https://www.w3schools.com/css/)
- [W3Schools JavaScript](https://www.w3schools.com/js/)

---
**Autor:** Ing. Juan Carlos Sulbaran
**Curso:** Lenguaje de Marcas, FP DAM, Madrid
