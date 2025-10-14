import { CalcServices } from "../services/calculator.services.js";

export class CalcController {
  static postCalc(req, res) {
    try {
      const { expr } = req.body;
      const result = CalcServices.evaluate(expr);
      res.json({ resultado: result });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
