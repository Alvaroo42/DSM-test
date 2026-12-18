// Núcleo del banco: se carga antes que los ficheros de cada tema
(function () {
  // Fuera del examen de teoría: código, frameworks y HARIA van a prácticas.
  // Se saltan sin renumerar para no romper el progreso guardado.
  var FUERA = {};
  "T6.1-037 T6.1-040 T6.2-005 T6.2-006 T6.2-009 T6.2-010 T6.2-011 T6.2-012 T6.2-014 T6.2-026 T6.2-029 T6.2-030 T6.2-031 T6.2-032 T6.2-033 T6.2-034 T6.2-036 T6.2-037 T6.2-041 T6.2-042 T6.2-044 T6.2-045 T6.2-046 T6.2-047 T6.2-048 T7-021 T7-023 T7-025 T7-031 T7-033 T7-034 T7-035 T7-036 T7-038 T7-039 T7-041 T9-008 T9-009 T9-032 T9-042 T9-049 T9-050 T9-051 T9-052 T9-053 T9-054 T9-055 T9-056 T9-057 T9-058 T9-059 T9-062 T10-006 T10-007 T10-008 T10-009 T10-010 T10-013 T10-014 T10-015 T10-017 T10-018 T10-020 T10-021 T10-023 T10-024 T10-025 T10-026 T10-036 T10-038 T10-039 T10-040 T10-041 T10-042 T10-043 T10-044 T10-045 T10-046 T10-047 T10-048 T10-049 T10-050 T10-051 T10-055 T10-056 T10-057 T10-058 T10-059 T10-060 T10-063".split(" ").forEach(function (k) { FUERA[k] = 1; });
  var FIJA = /^(todas|todos|ninguna|ninguno|ambas|la opción a y b)\b|anteriores/i;
  window.B = {
    preguntas: [],
    add: function (tema, filas) {
      var self = this;
      filas.forEach(function (r, i) {
        var o = r[2];
        if (tema === "HARIA" || FUERA[tema + "-" + String(i + 1).padStart(3, "0")]) return;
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
