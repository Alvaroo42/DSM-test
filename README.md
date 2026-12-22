# DSM · Practica el test

Web de práctica tipo test para el examen de teoría de **Diseño de Sistemas Multimedia** (Universidad de Alicante, 3.º de Ingeniería Multimedia).

- 554 preguntas de teoría de los Temas 1 a 10, con los ejercicios de patrones GRASP, SOLID y GoF.
- Todas comprobadas contra las diapositivas del profesor del curso 2026 (texto y OCR de cada página). Las de exámenes antiguos o Daypo cuyo contenido ya no está en las diapositivas (Componente de Proceso, estilos de interacción, idiomas de interfaz, modos de data binding, ventajas del modelado…) quedan fuera, salvo las 37 de exámenes reales: se mantienen con la etiqueta «No está en diapositivas 2026» por si el profesor las reutiliza.
- Sin HARIA ni preguntas de código (EF Core, LINQ, HQL, xUnit, ASP.NET Core, Bootstrap, CSS): eso entra en prácticas. Están excluidas en `js/banco-core.js` sin renumerar los IDs.
- Preguntas de los exámenes de 2013, 2015, 2018/2019 y 2024, de los Daypo de otros alumnos y nuevas a partir de las diapositivas del curso 2026.
- Cuando las claves antiguas se contradicen, la respuesta sigue la diapositiva de 2026 y la explicación lo indica.
- Las opciones se barajan en cada intento (salvo las que dicen «Todas / Ninguna de las anteriores») y los distractores están equilibrados en longitud: la opción más larga es la correcta solo en el 23 % de los casos.

## Modos

- **Simulacro**: 20, 30, 40 o 60 preguntas repartidas por tema como en enero, con tiempo, penalización opcional y hoja de respuestas. La nota se ve al entregar.
- **Práctica**: corrección y explicación tras cada respuesta, con filtro por temas, fuente (examen real, Daypo, nueva) y dificultad.
- **Por temas**: todas las preguntas de un tema, en práctica o en examen.
- **Todas las preguntas**: las 554 barajadas, con la posición guardada para seguir otro día.
- **Repaso de falladas**: cada fallo vuelve hasta acertarlo dos veces seguidas.
- **Modo trampa**: solo las difíciles y las de «¿cuál NO…?».

El progreso se guarda en el `localStorage` del navegador y se puede exportar e importar desde «Progreso».

## Estructura

```
index.html
css/app.css
js/banco-core.js      núcleo del banco
js/data/*.js          preguntas por tema: [fuente, enunciado, opciones, correcta, explicación, dificultad]
js/app.js             lógica de la web
```

Sitio estático: se publica con GitHub Pages desde la rama `main`.
