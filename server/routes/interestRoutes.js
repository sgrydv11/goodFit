import express from "express";
import {
  sendInterest,
  acceptInterest,
  rejectInterest,
  getReceivedInterests,
  getSentInterests,
  getMatches
} from "../controllers/interestController.js";
import { protect } from "../middleware/authMiddleware.js";
import { sendInterestSchema, validateInterestBody } from "../validations/interestValidation.js";

const router = express.Router();

// All interest routes require auth
router.use(protect);

router.post("/send", validateInterestBody(sendInterestSchema), sendInterest);
router.put("/:id/accept", acceptInterest);
router.put("/:id/reject", rejectInterest);
router.get("/received", getReceivedInterests);
router.get("/sent", getSentInterests);
router.get("/matches", getMatches);

export default router;

