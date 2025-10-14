import express from "express";
import { CalcController } from "../controllers/calculator.controller.js";

const router = express.Router();

router.post("/calc", CalcController.postCalc);

export default router;
