import Expression from "../utils/expression.js";

export class CalcServices {
  static evaluate(expr) {
    const  result= Expression.evaluate(expr); 
    return result;
  }
}
