import express from "express";
import { confirmPayment, createCheckoutSession } from "../controllers/payment.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/create-session", authenticate, createCheckoutSession);
router.post("/confirm", authenticate, confirmPayment);

export default router;
