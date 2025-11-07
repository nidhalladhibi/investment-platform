import express from "express";
import { getUserPortfolio, addInvestment } from "../controllers/portfolioController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", protect, getUserPortfolio);
router.post("/add", protect, addInvestment);

export default router;
