# Manual de Supervivencia Gamer: League of Legends

## Descripción

Este proyecto es una página web desarrollada en HTML, estilizada con CSS y, en esta última etapa, dotada de interactividad con JavaScript. Funciona como una guía esencial para mejorar tu rendimiento en el videojuego League of Legends, permitiendo buscar consejos, ver información adicional bajo demanda y enviar un formulario de contacto con validación en tiempo real.

## Tecnologías Utilizadas

- HTML5 Semántico
- CSS3 (Variables, Flexbox, Grid Layout)
- JavaScript (ES6, manipulación del DOM, eventos)
- Google Fonts (Cinzel y Roboto)
- Git y GitHub

## Mejoras Visuales Incorporadas (Parte 2)

- **Diseño Responsive:** El sitio se adapta perfectamente a pantallas de escritorio, tablets (768px) y celulares (480px) utilizando Media Queries.
- **Layout Moderno:** Se implementó CSS Grid para estructurar la sección de consejos y el formulario de contacto, además de Flexbox para alinear el menú de navegación principal.
- **Estilos y Componentes:**
  - Paleta de colores coherente y temática (inspirada en la interfaz del juego).
  - Sistema de tarjetas (`cards`) con sombras (`box-shadow`) y bordes redondeados (`border-radius`) para organizar la información.
  - Transiciones suaves y efectos visuales (`hover`) en botones y enlaces.

## Funcionalidades Implementadas (Parte 3 - JavaScript)

- **Buscador de consejos:** funcionalidad principal del proyecto. Filtra en tiempo real (evento `input`) un array de consejos (texto + categoría) y los renderiza dinámicamente en el DOM.
- **Recomendación extra colapsable:** un botón (evento `click`) muestra u oculta un tip adicional sobre herramientas de análisis de partidas.
- **Resaltado de tarjetas:** al pasar el mouse sobre los artículos de consejos (evento `mouseover` / `mouseout`) se resalta la tarjeta correspondiente.
- **Validación del formulario de contacto:** controla que los campos obligatorios no estén vacíos y que el email tenga un formato válido, usando `try/catch` para manejar los errores y mostrar mensajes claros al usuario (evento `submit`).
- Todo el código JavaScript está organizado en funciones con responsabilidad única, dentro de un archivo externo `script.js` vinculado desde `index.html`.

## Contenido

- **Página principal:** en esta página se podrán ver diferentes consejos para subir de elo o por lo menos no estar tan "stucked".
- **Consejos para jugadores:** consejos "fáciles" o comunes a tener en cuenta a la hora de subir elo de la forma más rápida y eficiente posible, más un buscador interactivo para filtrarlos.
- **Herramientas útiles:** tabla con las mejores herramientas para jugar y obtener ventaja, más una recomendación extra desplegable.
- **Imágenes:** dos imágenes de muestra (equipo competitivo eligiendo personaje y minimapa del juego) y un video con una de las mecánicas más importantes del juego.
- **Formulario de contacto:** permite a cualquier visitante enviar un mensaje, con validación de campos y feedback visual inmediato.

## Enlace al repositorio

https://github.com/JuanCarlosGarcia01/TP_N1

## AUTOR

- Garcia Chamorro Juan Carlos
