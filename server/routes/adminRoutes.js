import express from "express";
import {
  listUsers,
  listProfiles,
  approveProfile,
  rejectProfile,
  deleteUser,
  getStats
} from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All admin routes protected and admin-only
router.use(protect);
router.use(requireRole("admin"));

router.get("/users", listUsers);
router.get("/profiles", listProfiles);
router.put("/profile/:id/approve", approveProfile);
router.put("/profile/:id/reject", rejectProfile);
router.delete("/user/:id", deleteUser);
router.get("/stats", getStats);

export default router;

