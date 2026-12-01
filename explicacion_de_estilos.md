# Explicación educativa de cada línea de styles.css

Este documento explica, línea a línea y de forma educativa, el archivo styles.css de la Calculadora de IMC. El objetivo es que comprendas el propósito de cada instrucción CSS, como si estuvieras en clase de 1º de DAW.

---

## 1. Cabecera y comentario inicial

```
/* ==============================================
   Calculadora de IMC — Estilos
   Proyecto educativo: Lenguaje de Marcas — DAM
   ============================================== */
```
- **¿Por qué?**: Es un comentario que describe el archivo. Ayuda a identificar el propósito y el contexto del código. No afecta al diseño, pero es buena práctica documentar.

---

## 2. Variables CSS (Custom Properties)

```
:root {
  --color-primario: #2563eb;
  --color-primario-oscuro: #1d4ed8;
  --color-primario-claro: #dbeafe;
  --color-exito: #16a34a;
  --color-exito-claro: #dcfce7;
  --color-advertencia: #eab308;
  --color-advertencia-claro: #fef9c3;
  --color-peligro: #dc2626;
  --color-peligro-claro: #fee2e2;
  --color-info: #0891b2;
  --color-info-claro: #cffafe;
  --color-fondo: #f1f5f9;
  --color-superficie: #ffffff;
  --color-texto: #1e293b;
  --color-texto-suave: #64748b;
  --color-borde: #e2e8f0;
  --radio: 0.75rem;
  --sombra: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
  --sombra-md: 0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06);
  --max-ancho: 800px;
  --fuente: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
```
- **¿Por qué?**: Definimos variables globales para colores, fuentes, sombras, etc. Así, si queremos cambiar un color o la fuente, solo modificamos aquí y se actualiza en todo el sitio.
- **Ejemplo**: `--color-primario` se usa para el color principal del diseño.

---

## 3. Reset de estilos

```
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```
- **¿Por qué?**: Elimina los márgenes y rellenos por defecto de todos los elementos y hace que el tamaño de los elementos sea más predecible. Así, evitamos sorpresas al maquetar.
- `box-sizing: border-box;`: El ancho y alto incluyen el padding y el borde.
- `margin: 0;` y `padding: 0;`: Elimina espacios automáticos de los navegadores.

---

## 4. Estilos base del body

```
body {
  font-family: var(--fuente);
  color: var(--color-texto);
  background-color: var(--color-fondo);
  line-height: 1.6;
  min-height: 100vh;
}
```
- **¿Por qué?**: Define la fuente, color de texto, fondo y altura mínima del cuerpo de la página.
- `font-family`: Fuente principal, usando la variable.
- `color`: Color del texto.
- `background-color`: Color de fondo.
- `line-height`: Espaciado entre líneas para mejorar la lectura.
- `min-height: 100vh;`: El body ocupa al menos toda la altura de la ventana.

---

## 5. Header (cabecera)

```
.header {
  background: linear-gradient(135deg, var(--color-primario), var(--color-primario-oscuro));
  color: #fff;
  text-align: center;
  padding: 2rem 1rem 1.5rem;
}
```
- **¿Por qué?**: Da un fondo degradado, color de texto blanco, centra el contenido y añade espacio alrededor.

---

## 6. Títulos y párrafos del header

```
.header h1 {
  font-size: 1.75rem;
  margin-bottom: 0.25rem;
}
.header > p {
  opacity: 0.85;
  font-size: 1rem;
  margin-bottom: 1rem;
}
```
- **¿Por qué?**: Ajusta el tamaño y separación de los títulos y textos de la cabecera.

---

## 7. Navegación

```
.nav {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.nav a {
  color: #fff;
  text-decoration: none;
  padding: 0.4rem 1rem;
  border-radius: 2rem;
  font-size: 0.875rem;
  background: rgba(255, 255, 255, 0.15);
  transition: background 0.2s;
}
.nav a:hover,
.nav a:focus {
  background: rgba(255, 255, 255, 0.3);
}
```
- **¿Por qué?**: Crea una barra de navegación horizontal, con enlaces estilizados y efecto al pasar el ratón.

---

## 8. Contenedor principal

```
.contenedor {
  max-width: var(--max-ancho);
  margin: 0 auto;
  padding: 1.5rem 1rem;
}
```
- **¿Por qué?**: Limita el ancho del contenido y lo centra en la página.

---

## 9. Secciones y títulos

```
.seccion {
  margin-bottom: 2rem;
}
.seccion h2 {
  font-size: 1.4rem;
  margin-bottom: 1rem;
  color: var(--color-primario-oscuro);
}
.seccion h3 {
  font-size: 1.1rem;
  margin: 1rem 0 0.5rem;
}
.seccion p {
  margin-bottom: 0.75rem;
}
```
- **¿Por qué?**: Da separación entre secciones y define estilos para títulos y párrafos.

---

## 10. Formulario

```
.formulario {
  background: var(--color-superficie);
  border-radius: var(--radio);
  box-shadow: var(--sombra-md);
  overflow: hidden;
}
.formulario fieldset {
  border: none;
  padding: 1.5rem;
}
.formulario legend {
  font-weight: 700;
  font-size: 1.05rem;
  margin-bottom: 1rem;
  color: var(--color-texto);
}
```
- **¿Por qué?**: Da aspecto de tarjeta al formulario, con bordes redondeados y sombra. Elimina el borde del fieldset y estiliza el título del formulario.

---

## 11. Campos del formulario

```
.campo {
  margin-bottom: 1rem;
}
.campo label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.35rem;
  font-size: 0.95rem;
}
.campo input,
.campo select {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 2px solid var(--color-borde);
  border-radius: var(--radio);
  font-size: 1rem;
  font-family: var(--fuente);
  transition: border-color 0.2s;
  background-color: var(--color-superficie);
}
.campo input:focus,
.campo select:focus {
  outline: none;
  border-color: var(--color-primario);
  box-shadow: 0 0 0 3px var(--color-primario-claro);
}
```
- **¿Por qué?**: Mejora la usabilidad y accesibilidad de los campos del formulario, haciéndolos más visibles y agradables al interactuar.

---

## 12. Botones

```
.botones {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
}
.btn {
  padding: 0.7rem 1.5rem;
  border: none;
  border-radius: var(--radio);
  font-size: 1rem;
  font-weight: 600;
  font-family: var(--fuente);
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}
.btn:active {
  transform: scale(0.97);
}
.btn--primario {
  background: var(--color-primario);
  color: #fff;
}
.btn--primario:hover {
  background: var(--color-primario-oscuro);
}
.btn--secundario {
  background: var(--color-borde);
  color: var(--color-texto);
}
.btn--secundario:hover {
  background: #cbd5e1;
}
```
- **¿Por qué?**: Define la apariencia y comportamiento de los botones, diferenciando entre primarios y secundarios.

---

## 13. Resultado del IMC

```
.resultado {
  background: var(--color-superficie);
  border-radius: var(--radio);
  box-shadow: var(--sombra);
  padding: 1.5rem;
  margin-top: 1.25rem;
  border-left: 5px solid var(--color-borde);
  animation: aparecer 0.4s ease;
}
.oculto {
  display: none;
}
.resultado__valor {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}
.resultado__valor strong {
  font-size: 1.8rem;
  color: var(--color-primario);
}
.resultado__categoria {
  font-size: 1.1rem;
  font-weight: 700;
  padding: 0.35rem 0.75rem;
  border-radius: 2rem;
  display: inline-block;
}
.resultado__detalle {
  font-size: 0.875rem;
  color: var(--color-texto-suave);
  margin-top: 0.5rem;
  line-height: 1.5;
}
```
- **¿Por qué?**: Da formato visual al resultado del cálculo, con colores, bordes y animaciones.

---

## 14. Colores según categoría de IMC

```
.resultado--bajo { border-left-color: var(--color-info); }
.resultado--bajo .resultado__categoria { background: var(--color-info-claro); color: var(--color-info); }
.resultado--normal { border-left-color: var(--color-exito); }
.resultado--normal .resultado__categoria { background: var(--color-exito-claro); color: var(--color-exito); }
.resultado--sobrepeso { border-left-color: var(--color-advertencia); }
.resultado--sobrepeso .resultado__categoria { background: var(--color-advertencia-claro); color: #92400e; }
.resultado--obesidad { border-left-color: var(--color-peligro); }
.resultado--obesidad .resultado__categoria { background: var(--color-peligro-claro); color: var(--color-peligro); }
```
- **¿Por qué?**: Cambia el color del resultado según la categoría del IMC (bajo, normal, sobrepeso, obesidad).

---

## 15. Barra visual del IMC

```
.resultado__barra {
  position: relative;
  height: 1.25rem;
  border-radius: var(--radio);
  background: linear-gradient(
    to right,
    var(--color-info) 0%,
    var(--color-exito) 30%,
    var(--color-advertencia) 60%,
    var(--color-peligro) 100%
  );
  margin-top: 1.25rem;
}
.resultado__barra::after {
  content: "";
  position: absolute;
  top: -5px;
  left: var(--posicion, 50%);
  width: 5px;
  height: calc(100% + 10px);
  background: var(--color-texto);
  border-radius: 3px;
  transition: left 0.4s ease;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
}
.resultado__etiquetas {
  display: flex;
  justify-content: space-between;
  font-size: 0.7rem;
  color: var(--color-texto-suave);
  margin-top: 0.25rem;
  position: relative;
  top: 1.5rem;
}
```
- **¿Por qué?**: Representa visualmente el valor del IMC en una barra de colores.

---

## 16. Fórmula y ejemplo de cálculo

```
.formula {
  background: var(--color-primario-claro);
  border-radius: var(--radio);
  padding: 1.25rem;
  text-align: center;
  margin: 1rem 0;
}
.formula p {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-primario-oscuro);
  margin-bottom: 0.25rem;
}
.formula figcaption {
  font-size: 0.85rem;
  color: var(--color-texto-suave);
}
.ejemplo-calculo {
  background: var(--color-fondo);
  padding: 0.75rem 1rem;
  border-radius: var(--radio);
  font-family: monospace;
  font-size: 0.95rem;
}
```
- **¿Por qué?**: Da formato especial a la sección donde se explica la fórmula y el ejemplo de cálculo.

---

## 17. Tablas

```
.tabla-responsive {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  background: var(--color-superficie);
  border-radius: var(--radio);
  overflow: hidden;
  box-shadow: var(--sombra);
}
thead {
  background: var(--color-primario);
  color: #fff;
}
th,
td {
  padding: 0.75rem 1rem;
  text-align: left;
}
th {
  font-weight: 600;
}
tbody tr {
  border-bottom: 1px solid var(--color-borde);
}
tbody tr:last-child {
  border-bottom: none;
}
.fila--bajo td:first-child { border-left: 4px solid var(--color-info); }
.fila--normal td:first-child { border-left: 4px solid var(--color-exito); }
.fila--sobrepeso td:first-child { border-left: 4px solid var(--color-advertencia); }
.fila--obesidad td:first-child { border-left: 4px solid var(--color-peligro); }
.nota {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: var(--color-texto-suave);
}
```
- **¿Por qué?**: Mejora la visualización de tablas y resalta filas según la categoría.

---

## 18. Avisos (aside)

```
.aviso {
  background: var(--color-advertencia-claro);
  border-left: 4px solid var(--color-advertencia);
  border-radius: var(--radio);
  padding: 1.25rem;
  margin-bottom: 2rem;
}
.aviso h3 {
  font-size: 1rem;
  margin-bottom: 0.5rem;
}
.aviso p {
  font-size: 0.9rem;
  color: var(--color-texto);
}
```
- **¿Por qué?**: Da formato especial a los avisos para que llamen la atención del usuario.

---

## 19. Footer (pie de página)

```
.footer {
  text-align: center;
  padding: 1.5rem 1rem;
  border-top: 1px solid var(--color-borde);
  color: var(--color-texto-suave);
  font-size: 0.85rem;
}
.footer p {
  margin-bottom: 0.25rem;
}
```
- **¿Por qué?**: Centra y estiliza el pie de página.

---

## 20. Animaciones

```
@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```
- **¿Por qué?**: Define una animación para que los elementos aparezcan suavemente.

---

## 21. Responsive (adaptación a pantallas grandes)

```
@media (min-width: 768px) {
  .header {
    padding: 2.5rem 2rem 1.75rem;
  }
  .header h1 {
    font-size: 2.25rem;
  }
  .contenedor {
    padding: 2rem 2rem;
  }
  .seccion h2 {
    font-size: 1.6rem;
  }
  .botones {
    justify-content: flex-start;
  }
}
```
- **¿Por qué?**: Ajusta el diseño para que se vea mejor en pantallas grandes (tablets y ordenadores).

---

**Recuerda:**
- Los comentarios y la organización del CSS ayudan a entender y mantener el código.
- Las variables CSS facilitan la personalización y el mantenimiento.
- Cada bloque tiene un propósito visual y funcional.

¡Sigue practicando y experimentando con los estilos para dominar el diseño web!
