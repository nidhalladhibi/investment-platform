import express from "express";
import { getFunds, createFund } from "../controllers/fundController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", getFunds);
router.post("/", protect, createFund);

export default router;
