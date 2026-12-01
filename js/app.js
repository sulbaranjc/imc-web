// ================================================
// Calculadora de IMC — Lógica JavaScript
// Proyecto educativo: Lenguaje de Marcas — DAM
//
// El cálculo del IMC se ajusta según:
//   - Edad: rangos diferentes para adultos (18-64),
//     adultos mayores (65+) y menores de 18.
//   - Sexo: en adultos mayores, los rangos óptimos
//     difieren entre hombres y mujeres.
//   - Contextura corporal: desplaza los umbrales
//     ±1 punto para complexión pequeña/grande.
// ================================================

document.addEventListener("DOMContentLoaded", function () {

  // Referencias a elementos del DOM
  var form = document.getElementById("imc-form");
  var modal = document.getElementById("modal-resultado");
  var resultado = document.getElementById("resultado");
  var imcValor = document.getElementById("imc-valor");
  var imcCategoria = document.getElementById("imc-categoria");
  var imcDetalle = document.getElementById("imc-detalle");
  var imcBarra = document.getElementById("imc-barra");

  // Evento: envío del formulario
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    // Leer valores del formulario
    var peso = parseFloat(document.getElementById("peso").value);
    var alturaCm = parseFloat(document.getElementById("altura").value);
    var edad = parseInt(document.getElementById("edad").value, 10);
    var sexo = document.getElementById("sexo").value;
    var contextura = document.getElementById("contextura").value;

    // Convertir altura de cm a metros
    var alturaM = alturaCm / 100;

    // Calcular IMC: peso (kg) / altura (m)^2
    var imc = peso / (alturaM * alturaM);
    imc = Math.round(imc * 10) / 10; // Redondear a 1 decimal

    // Obtener categoría ajustada por edad, sexo y contextura
    var categoria = obtenerCategoria(imc, edad, sexo, contextura);

    // Mostrar el valor del IMC
    imcValor.textContent = imc;

    // Mostrar la categoría con su clase CSS
    imcCategoria.textContent = categoria.texto;

    // Mostrar detalle explicativo
    imcDetalle.textContent = categoria.detalle;

    // Aplicar clase de categoría al contenedor del resultado
    resultado.className = "resultado " + categoria.claseContenedor;

    // Posicionar el marcador en la barra visual
    // Mapeamos el IMC del rango 15-45 al rango 0%-100%
    var porcentaje = ((imc - 15) / 30) * 100;
    porcentaje = Math.min(Math.max(porcentaje, 0), 100);
    imcBarra.style.setProperty("--posicion", porcentaje + "%");

    // Dibujar la ilustración según nivel de peso, sexo y contextura
    mostrarFigura(categoria, sexo, contextura);

    // Mostrar el resultado en la ventana modal
    if (!modal.open) {
      modal.showModal();
    }
  });

  // Modales informativas: abrir desde la navegación
  var botonesAbrir = document.querySelectorAll("[data-modal]");
  for (var i = 0; i < botonesAbrir.length; i++) {
    botonesAbrir[i].addEventListener("click", function () {
      document.getElementById(this.getAttribute("data-modal")).showModal();
    });
  }

  // Modales informativas: cerrar con el botón ×
  var botonesCerrar = document.querySelectorAll("[data-cerrar]");
  for (var j = 0; j < botonesCerrar.length; j++) {
    botonesCerrar[j].addEventListener("click", function () {
      this.closest("dialog").close();
    });
  }

  // Todas las modales: cerrar al hacer clic en el fondo
  var todasModales = document.querySelectorAll("dialog.modal");
  for (var k = 0; k < todasModales.length; k++) {
    todasModales[k].addEventListener("click", function (evento) {
      if (evento.target === this) {
        this.close();
      }
    });
  }

  // Cerrar la modal con los botones
  document.getElementById("modal-cerrar").addEventListener("click", function () {
    modal.close();
  });
  document.getElementById("modal-aceptar").addEventListener("click", function () {
    modal.close();
  });

  // Cerrar al hacer clic en el fondo (fuera del contenido)
  modal.addEventListener("click", function (evento) {
    if (evento.target === modal) {
      modal.close();
    }
  });

  // Evento: limpiar formulario
  form.addEventListener("reset", function () {
    if (modal.open) {
      modal.close();
    }
  });

  // ---------- Ilustración ----------

  /**
   * Convierte la categoría en un nivel numérico (0-4):
   * 0 bajo peso, 1 normal, 2 sobrepeso, 3 obesidad I, 4 obesidad II-III.
   */
  function obtenerNivel(categoria) {
    if (categoria.claseContenedor === "resultado--bajo") { return 0; }
    if (categoria.claseContenedor === "resultado--normal") { return 1; }
    if (categoria.claseContenedor === "resultado--sobrepeso") { return 2; }
    return /grado II/.test(categoria.texto) ? 4 : 3;
  }

  /**
   * Dibuja la figura y las etiquetas descriptivas.
   */
  function mostrarFigura(categoria, sexo, contextura) {
    var nivel = obtenerNivel(categoria);
    var nombreSexo = sexo === "mujer" ? "Mujer" : "Hombre";
    var nombresContextura = { pequena: "pequeña", mediana: "mediana", grande: "grande" };
    var textoContextura = nombresContextura[contextura] || "mediana";

    var descripcion = nombreSexo + ", contextura " + textoContextura + ": " + categoria.texto;
    document.getElementById("figura-svg").innerHTML = crearSvgFigura(nivel, sexo, contextura, descripcion);

    document.getElementById("figura-chips").innerHTML =
      '<span class="chip">' + nombreSexo + "</span>" +
      '<span class="chip">Contextura ' + textoContextura + "</span>" +
      '<span class="chip chip--categoria">' + categoria.texto + "</span>";
  }

  /**
   * Genera el SVG de una silueta frontal. Las medidas dependen de:
   *   - nivel: ancho de cintura, caderas, extremidades y cabeza
   *   - sexo: hombros más anchos (hombre) o caderas más marcadas (mujer)
   *   - contextura: escala la estructura ósea (hombros y extremidades)
   */
  function crearSvgFigura(nivel, sexo, contextura, descripcion) {
    var cx = 135;
    var esMujer = sexo === "mujer";
    var f = contextura === "pequena" ? 0.88 : (contextura === "grande" ? 1.14 : 1);

    // Anchuras (semianchos) en unidades del viewBox
    var cintura = [22, 27, 35, 45, 56][nivel];
    var hombros = ((esMujer ? 31 : 38) + nivel * 2) * f;
    if (esMujer && nivel < 2) { cintura -= 4; }
    var caderas = cintura + (esMujer ? 9 : 2);
    var grosorBrazo = (9 + nivel * 2.5) * f;
    var anchoPierna = (15 + nivel * 3.5) * f;
    var radioCabeza = 19 + nivel * 1.2;
    var cabezaY = 52;

    // Coordenadas calculadas
    var xBrazo = cx - Math.max(cintura, caderas) - grosorBrazo / 2 - 5;
    var xBrazoD = cx + (cx - xBrazo);
    var s = [];

    s.push('<svg viewBox="0 0 270 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + descripcion + '">');

    // Fondo y sombra
    s.push('<circle class="figura__fondo" cx="' + cx + '" cy="150" r="122"/>');
    s.push('<ellipse class="figura__sombra" cx="' + cx + '" cy="268" rx="' + (52 + nivel * 5) + '" ry="6"/>');

    // Guías pedagógicas
    var guias = [[90, "hombros"], [138, "cintura"], [176, "caderas"]];
    for (var i = 0; i < guias.length; i++) {
      s.push('<line class="figura__guia" x1="20" y1="' + guias[i][0] + '" x2="218" y2="' + guias[i][0] + '"/>');
      s.push('<text class="figura__texto" x="222" y="' + (guias[i][0] + 3) + '">' + guias[i][1] + "</text>");
    }

    // Pelo largo (detrás de la cabeza) para mujer
    if (esMujer) {
      s.push('<rect class="figura__pelo" x="' + (cx - radioCabeza - 5) + '" y="' + (cabezaY - radioCabeza - 4) +
        '" width="' + (radioCabeza * 2 + 10) + '" height="' + (radioCabeza * 2 + 36) + '" rx="' + (radioCabeza + 4) + '"/>');
    }

    // Brazos
    s.push('<path class="figura__miembro" stroke-width="' + grosorBrazo + '" d="M' + (cx - hombros + 4) + ' 94 L' + xBrazo + ' 168"/>');
    s.push('<path class="figura__miembro" stroke-width="' + grosorBrazo + '" d="M' + (cx + hombros - 4) + ' 94 L' + xBrazoD + ' 168"/>');

    // Piernas
    s.push('<rect class="figura__cuerpo" x="' + (cx - anchoPierna - 1.5) + '" y="172" width="' + anchoPierna + '" height="84" rx="' + (anchoPierna / 2) + '"/>');
    s.push('<rect class="figura__cuerpo" x="' + (cx + 1.5) + '" y="172" width="' + anchoPierna + '" height="84" rx="' + (anchoPierna / 2) + '"/>');

    // Cuello
    s.push('<rect class="figura__cuerpo" x="' + (cx - 8 * f) + '" y="66" width="' + (16 * f) + '" height="22" rx="6"/>');

    // Torso
    var L = function (d) { return cx - d; };
    var R = function (d) { return cx + d; };
    s.push('<path class="figura__cuerpo" d="' +
      "M" + (L(hombros) + 10) + " 80 Q" + L(hombros) + " 80 " + L(hombros) + " 94 " +
      "C" + L(hombros) + " 118 " + L(cintura) + " 118 " + L(cintura) + " 138 " +
      "C" + L(cintura) + " 158 " + L(caderas) + " 160 " + L(caderas) + " 182 " +
      "L" + R(caderas) + " 182 " +
      "C" + R(caderas) + " 160 " + R(cintura) + " 158 " + R(cintura) + " 138 " +
      "C" + R(cintura) + " 118 " + R(hombros) + " 118 " + R(hombros) + " 94 " +
      "Q" + R(hombros) + " 80 " + (R(hombros) - 10) + ' 80 Z"/>');

    // Cabeza
    s.push('<circle class="figura__cuerpo" cx="' + cx + '" cy="' + cabezaY + '" r="' + radioCabeza + '"/>');

    // Pelo superior (flequillo / corto)
    var top = cabezaY - radioCabeza - 4;
    if (esMujer) {
      s.push('<path class="figura__pelo" d="M' + (cx - radioCabeza - 2) + " " + (cabezaY - 2) + " Q" + (cx - radioCabeza) + " " + top +
        " " + cx + " " + top + " Q" + (cx + radioCabeza) + " " + top + " " + (cx + radioCabeza + 2) + " " + (cabezaY - 2) +
        " Q" + (cx + 4) + " " + (cabezaY - radioCabeza + 6) + " " + (cx - radioCabeza - 2) + " " + (cabezaY - 2) + ' Z"/>');
    } else {
      s.push('<path class="figura__pelo" d="M' + (cx - radioCabeza) + " " + (cabezaY - 4) + " Q" + (cx - radioCabeza) + " " + top +
        " " + cx + " " + top + " Q" + (cx + radioCabeza) + " " + top + " " + (cx + radioCabeza) + " " + (cabezaY - 4) +
        " Q" + cx + " " + (cabezaY - radioCabeza + 2) + " " + (cx - radioCabeza) + " " + (cabezaY - 4) + ' Z"/>');
    }

    // Ojos
    s.push('<circle class="figura__ojo" cx="' + (cx - 7) + '" cy="' + (cabezaY + 3) + '" r="2"/>');
    s.push('<circle class="figura__ojo" cx="' + (cx + 7) + '" cy="' + (cabezaY + 3) + '" r="2"/>');

    s.push("</svg>");
    return s.join("");
  }

  /**
   * Obtiene el ajuste de los umbrales según la contextura corporal.
   * Contextura pequeña: -1 punto en cada umbral.
   * Contextura grande: +1 punto en cada umbral.
   * Contextura mediana: sin ajuste.
   */
  function obtenerAjusteContextura(contextura) {
    if (contextura === "pequena") {
      return -1;
    }
    if (contextura === "grande") {
      return 1;
    }
    return 0; // mediana
  }

  /**
   * Determina la categoría del IMC según la clasificación de la OMS,
   * ajustada por edad, sexo y contextura corporal.
   *
   * Grupos de edad:
   *   - Menores de 18: clasificación orientativa con aviso pediátrico
   *   - Adultos (18-64): rangos estándar OMS
   *   - Adultos mayores (65+): rangos ajustados por sexo
   *
   * Contextura: desplaza todos los umbrales ±1 punto
   */
  function obtenerCategoria(imc, edad, sexo, contextura) {
    var ajuste = obtenerAjusteContextura(contextura);

    // Menores de 18 años: el IMC debe interpretarse con percentiles
    if (edad < 18) {
      return clasificarMenor(imc, ajuste);
    }

    // Adultos mayores (65+): rangos más amplios, diferenciados por sexo
    if (edad >= 65) {
      return clasificarMayor(imc, sexo, ajuste);
    }

    // Adultos (18-64): rangos estándar OMS con matiz por sexo
    return clasificarAdulto(imc, sexo, ajuste);
  }

  /**
   * Clasificación para adultos (18-64 años).
   * Umbrales estándar OMS: 18.5 / 25 / 30 / 35 / 40
   *
   * En mujeres, un porcentaje de grasa corporal mayor es fisiológicamente
   * normal, por lo que se añade una nota informativa.
   */
  function clasificarAdulto(imc, sexo, ajuste) {
    var umbralBajo = 18.5 + ajuste;
    var umbralNormal = 25 + ajuste;
    var umbralSobrepeso = 30 + ajuste;
    var umbralObesidad1 = 35 + ajuste;
    var umbralObesidad2 = 40 + ajuste;

    var textoContextura = obtenerTextoContextura(ajuste);
    var textoSexo = "";
    if (sexo === "mujer") {
      textoSexo = " Las mujeres tienen fisiológicamente mayor porcentaje de grasa corporal que los hombres.";
    }

    if (imc < umbralBajo) {
      return {
        texto: "Bajo peso",
        detalle: "IMC por debajo de " + umbralBajo + "." + textoSexo + textoContextura,
        claseContenedor: "resultado--bajo"
      };
    }
    if (imc < umbralNormal) {
      return {
        texto: "Peso normal",
        detalle: "IMC entre " + umbralBajo + " y " + (umbralNormal - 0.1) + "." + textoSexo + textoContextura,
        claseContenedor: "resultado--normal"
      };
    }
    if (imc < umbralSobrepeso) {
      return {
        texto: "Sobrepeso",
        detalle: "IMC entre " + umbralNormal + " y " + (umbralSobrepeso - 0.1) + "." + textoSexo + textoContextura,
        claseContenedor: "resultado--sobrepeso"
      };
    }
    if (imc < umbralObesidad1) {
      return {
        texto: "Obesidad grado I",
        detalle: "IMC entre " + umbralSobrepeso + " y " + (umbralObesidad1 - 0.1) + "." + textoSexo + textoContextura,
        claseContenedor: "resultado--obesidad"
      };
    }
    if (imc < umbralObesidad2) {
      return {
        texto: "Obesidad grado II",
        detalle: "IMC entre " + umbralObesidad1 + " y " + (umbralObesidad2 - 0.1) + "." + textoSexo + textoContextura,
        claseContenedor: "resultado--obesidad"
      };
    }
    return {
      texto: "Obesidad grado III",
      detalle: "IMC igual o superior a " + umbralObesidad2 + "." + textoSexo + textoContextura,
      claseContenedor: "resultado--obesidad"
    };
  }

  /**
   * Clasificación para adultos mayores (65+ años).
   *
   * Según estudios geriátricos, los rangos óptimos varían por sexo:
   *   - Hombres: IMC óptimo 27-28, saludable 23-30
   *   - Mujeres: IMC óptimo 27-32, saludable 23-33
   *
   * Un IMC ligeramente superior es protector en esta edad
   * contra osteoporosis y sarcopenia.
   */
  function clasificarMayor(imc, sexo, ajuste) {
    var umbralBajo, umbralNormal, umbralSobrepeso;

    if (sexo === "mujer") {
      // Mujeres mayores: rangos más amplios
      umbralBajo = 23 + ajuste;
      umbralNormal = 30 + ajuste;
      umbralSobrepeso = 34 + ajuste;
    } else {
      // Hombres mayores
      umbralBajo = 23 + ajuste;
      umbralNormal = 28 + ajuste;
      umbralSobrepeso = 32 + ajuste;
    }

    var textoContextura = obtenerTextoContextura(ajuste);
    var textoEdad = " Rangos ajustados para mayores de 65 años (" + (sexo === "mujer" ? "mujer" : "hombre") + ").";

    if (imc < umbralBajo) {
      return {
        texto: "Bajo peso",
        detalle: "IMC por debajo de " + umbralBajo + "." + textoEdad + textoContextura,
        claseContenedor: "resultado--bajo"
      };
    }
    if (imc < umbralNormal) {
      return {
        texto: "Peso normal",
        detalle: "IMC entre " + umbralBajo + " y " + (umbralNormal - 0.1) + "." + textoEdad + textoContextura,
        claseContenedor: "resultado--normal"
      };
    }
    if (imc < umbralSobrepeso) {
      return {
        texto: "Sobrepeso",
        detalle: "IMC entre " + umbralNormal + " y " + (umbralSobrepeso - 0.1) + "." + textoEdad + textoContextura,
        claseContenedor: "resultado--sobrepeso"
      };
    }
    return {
      texto: "Obesidad",
      detalle: "IMC igual o superior a " + umbralSobrepeso + "." + textoEdad + textoContextura,
      claseContenedor: "resultado--obesidad"
    };
  }

  /**
   * Clasificación orientativa para menores de 18 años.
   * Se usan rangos aproximados como referencia, pero se recomienda
   * consultar tablas de percentiles pediátricos por edad y sexo.
   */
  function clasificarMenor(imc, ajuste) {
    var umbralBajo = 14 + ajuste;
    var umbralNormal = 21 + ajuste;
    var umbralSobrepeso = 25 + ajuste;

    var textoEdad = " En menores de 18 años, consulta las tablas de percentiles por edad y sexo de la OMS para una valoración precisa.";
    var textoContextura = obtenerTextoContextura(ajuste);

    if (imc < umbralBajo) {
      return {
        texto: "Posible bajo peso",
        detalle: "IMC por debajo de " + umbralBajo + " (orientativo)." + textoEdad + textoContextura,
        claseContenedor: "resultado--bajo"
      };
    }
    if (imc < umbralNormal) {
      return {
        texto: "Rango normal (orientativo)",
        detalle: "IMC entre " + umbralBajo + " y " + (umbralNormal - 0.1) + " (orientativo)." + textoEdad + textoContextura,
        claseContenedor: "resultado--normal"
      };
    }
    if (imc < umbralSobrepeso) {
      return {
        texto: "Posible sobrepeso",
        detalle: "IMC entre " + umbralNormal + " y " + (umbralSobrepeso - 0.1) + " (orientativo)." + textoEdad + textoContextura,
        claseContenedor: "resultado--sobrepeso"
      };
    }
    return {
      texto: "Posible obesidad",
      detalle: "IMC igual o superior a " + umbralSobrepeso + " (orientativo)." + textoEdad + textoContextura,
      claseContenedor: "resultado--obesidad"
    };
  }

  /**
   * Genera texto explicativo sobre el ajuste por contextura.
   */
  function obtenerTextoContextura(ajuste) {
    if (ajuste < 0) {
      return " Umbrales ajustados -1 punto por contextura pequeña.";
    }
    if (ajuste > 0) {
      return " Umbrales ajustados +1 punto por contextura grande.";
    }
    return "";
  }

});
