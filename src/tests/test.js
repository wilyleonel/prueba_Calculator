import fetch from "node-fetch";

const API_URL = "http://localhost:8000/api/calc";

const tests = [
  //  Casos mínimos sugeridos
  { expr: "3 + 4 * 2", expected: 11 },
  { expr: "(1 + 2) * 3", expected: 9 },
  { expr: "7 / 2", expected: 3.5 },
  { expr: "0 * (5 + 3)", expected: 0 },
  { expr: " ( 10-3) *(2+1 ) ", expected: 21 },
  { expr: "8 / 0", expected: "DivisionByZero" },
  { expr: "(2+3", expected: "InvalidExpression" },
  { expr: "2 & 3", expected: "InvalidExpression" },

  // Casos adicionales
  { expr: "2 ^ 3", expected: 8 },
  { expr: "2 ^ 3 ^ 2", expected: 64 },
  { expr: "-5 + 2", expected: -3 },
  { expr: "3 * (-2)", expected: -6 },
  { expr: "-(3+2)", expected: -5 },
  { expr: "10 / 5 * 2", expected: 4 },
  { expr: "4 + (3 - 2) * 5", expected: 9 },
  { expr: "4 + (3 - (2 + 1))", expected: 4 },
  { expr: "3.5 + 2.5", expected: 6 },
  { expr: "(1 + 2) * (3 + 4)", expected: 21 },
  { expr: "(((2+3)*2)^2)/5", expected: 20 },
  { expr: "((2+3)*(2+(1*2)))/2", expected: 10 },
];

(async () => {
  console.log("🧪 Ejecutando 20 pruebas...");
  let passed = 0;

  for (const t of tests) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expr: t.expr }),
      });
      const data = await res.json();

      const result = data.resultado ?? data.error;
      const ok =
        typeof result === "number" && typeof t.expected === "number"
          ? Math.abs(result - t.expected) < 1e-9
          : result === t.expected;

      console.log(
        `${ok ? "✅" : "❌"} ${t.expr} → ${result} (esperado: ${t.expected})`
      );
      if (ok) passed++;
    } catch (err) {
      console.log(`❌ Error ejecutando: ${t.expr}`, err.message);
    }
  }

  console.log(`\n📊 ${passed}/${tests.length} pruebas aprobadas.`);
})();
