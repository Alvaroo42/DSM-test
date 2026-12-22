// Núcleo del banco: se carga antes que los ficheros de cada tema
(function () {
  // Fuera del examen de teoría: código, frameworks y HARIA van a prácticas;
  // y lo que ya no sale en las diapositivas de 2026 (verificado el 22/12/2026).
  // Se saltan sin renumerar para no romper el progreso guardado.
  var FUERA = {};
  "T6.1-037 T6.1-040 T6.2-005 T6.2-006 T6.2-009 T6.2-010 T6.2-011 T6.2-012 T6.2-014 T6.2-026 T6.2-029 T6.2-030 T6.2-031 T6.2-032 T6.2-033 T6.2-034 T6.2-036 T6.2-037 T6.2-041 T6.2-042 T6.2-044 T6.2-045 T6.2-046 T6.2-047 T6.2-048 T7-021 T7-023 T7-025 T7-031 T7-033 T7-034 T7-035 T7-036 T7-038 T7-039 T7-041 T9-008 T9-009 T9-032 T9-042 T9-049 T9-050 T9-051 T9-052 T9-053 T9-054 T9-055 T9-056 T9-057 T9-058 T9-059 T9-062 T10-006 T10-007 T10-008 T10-009 T10-010 T10-013 T10-014 T10-015 T10-017 T10-018 T10-020 T10-021 T10-023 T10-024 T10-025 T10-026 T10-036 T10-038 T10-039 T10-040 T10-041 T10-042 T10-043 T10-044 T10-045 T10-046 T10-047 T10-048 T10-049 T10-050 T10-051 T10-055 T10-056 T10-057 T10-058 T10-059 T10-060 T10-063 T1-012 T1-013 T1-021 T1-022 T1-023 T1-024 T1-025 T1-026 T1-027 T1-030 T1-031 T1-032 T1-045 T1-046 T1-047 T1-048 T1-056 T1-057 T1-063 T1-064 T2-005 T2-043 T2-051 T2-063 T2-065 T4-030 T4-031 T6.1-008 T6.1-023 T6.1-024 T6.1-025 T6.1-028 T6.1-044 T6.2-013 T7-042 T7-043 T7-044 T7-045 T7-046 T7-047 T7-048 T9-035 T9-036 T9-040 T9-041".split(" ").forEach(function (k) { FUERA[k] = 1; });
  // Preguntas de exámenes reales cuyo contenido ya no sale en las diapositivas de 2026:
  // se mantienen por si el profesor las reutiliza, con una etiqueta que lo avisa.
  var ANTIGUA = {};
  "T1-004 T1-007 T2-001 T2-002 T2-003 T2-004 T2-006 T2-010 T2-011 T2-012 T2-013 T2-014 T2-075 T3-016 T4-002 T4-003 T4-004 T6.1-002 T6.1-003 T6.1-004 T6.1-006 T6.1-007 T6.2-004 T7-001 T7-002 T7-003 T7-004 T7-005 T7-006 T7-007 T7-008 T7-009 T7-010 T7-011 T9-037 T9-038 T9-039".split(" ").forEach(function (k) { FUERA[k] = 0; ANTIGUA[k] = 1; });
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
          old: !!ANTIGUA[tema + "-" + String(i + 1).padStart(3, "0")],
          fix: o.length === 2 || o.some(function (x) { return FIJA.test(x); })
        });
      });
    }
  };
})();
