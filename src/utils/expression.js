export default class Expression {
  static evaluate(expr) {
    try {
      if (typeof expr !== "string" || !expr.trim()) throw "InvalidExpression";

      expr = expr.replace(/\s+/g, "");
      if (!/^[0-9+\-*/().^]+$/.test(expr)) throw "InvalidExpression";

      // Convertir negativos a una notación prefija
      expr = expr.replace(/(^|[(+\-*/^])-/g, "$1u");

      const tokens = this.#tokenize(expr);
      const rpn = this.#toRPN(tokens);
      const result = this.#evaluateRPN(rpn);
      return result;
    } catch (err) {
      if (err === "DivisionByZero") return "DivisionByZero";
      return "InvalidExpression";
    }
  }

  static #tokenize(expr) {
    const tokens = [];
    let num = "";

    // Dividir la expresión en tokens
    for (const char of expr) {
      if (/\d|\./.test(char)) num += char;
      else {
        if (num) tokens.push(num), (num = "");
        tokens.push(char);
      }
    }
    if (num) tokens.push(num);
    return tokens;
  }

  static #toRPN(tokens) {
    // Convertir a notación polaca inversa
    const prec = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3, u: 4 };
    const rightAssoc = { u: true };

    const output = [];
    const stack = [];

    for (const t of tokens) {
      if (!isNaN(t)) {
        output.push(t);
      } else if (t in prec) {
        while (
          stack.length &&
          stack.at(-1) in prec &&
          ((rightAssoc[t] && prec[stack.at(-1)] > prec[t]) ||
            (!rightAssoc[t] && prec[stack.at(-1)] >= prec[t]))
        ) {
          output.push(stack.pop());
        }
        stack.push(t);
      } else if (t === "(") {
        stack.push(t);
      } else if (t === ")") {
        while (stack.length && stack.at(-1) !== "(") output.push(stack.pop());
        if (!stack.length) throw "InvalidExpression";
        stack.pop();
      } else throw "InvalidExpression";
    }

    while (stack.length) {
      const op = stack.pop();
      if (op === "(" || op === ")") throw "InvalidExpression";
      output.push(op);
    }

    return output;
  }
  static #evaluateRPN(rpn) {
    const stack = [];

    // Evaluar la notación polaca inversa
    for (const t of rpn) {
      if (!isNaN(t)) {
        stack.push(parseFloat(t));
      } else if (t === "u") {
        const a = stack.pop();
        stack.push(-a);
      } else {
        const b = stack.pop();
        const a = stack.pop();
        if (t === "/" && b === 0) throw "DivisionByZero";
        switch (t) {
          case "+":
            stack.push(a + b);
            break;
          case "-":
            stack.push(a - b);
            break;
          case "*":
            stack.push(a * b);
            break;
          case "/":
            stack.push(a / b);
            break;
          case "^":
            stack.push(Math.pow(a, b));
            break;
          default:
            throw "InvalidExpression";
        }
      }
    }

    if (stack.length !== 1) throw "InvalidExpression";
    return stack[0];
  }
}
