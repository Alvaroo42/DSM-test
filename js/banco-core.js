// Núcleo del banco: se carga antes que los ficheros de cada tema
(function () {
  var FIJA = /^(todas|todos|ninguna|ninguno|ambas|la opción a y b)\b|anteriores/i;
  window.B = {
    preguntas: [],
    add: function (tema, filas) {
      var self = this;
      filas.forEach(function (r, i) {
        var o = r[2];
        self.preguntas.push({
          id: tema + "-" + String(i + 1).padStart(3, "0"),
          t: tema,
          src: r[0].split(","),
          q: r[1],
          o: o,
          a: r[3],
          e: r[4] || "",
          d: r[5] || 2,
          fix: o.length === 2 || o.some(function (x) { return FIJA.test(x); })
        });
      });
    }
  };
})();
