import express from "express";
import {
  createProfile,
  listProfiles,
  getMyProfile,
  getProfileById,
  updateProfile,
  deleteProfile
} from "../controllers/profileController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import {
  createProfileSchema,
  updateProfileSchema,
  validateProfileBody,
  validateProfileQuery
} from "../validations/profileValidation.js";

const router = express.Router();

// Public browse with filters, pagination, sorting
router.get("/", validateProfileQuery, listProfiles);

// Authenticated user profile operations
router.use(protect);

router.post("/", validateProfileBody(createProfileSchema), createProfile);
router.get("/me", getMyProfile);
router.get("/:id", getProfileById);
router.put("/:id", validateProfileBody(updateProfileSchema), updateProfile);

// Admin-only delete
router.delete("/:id", requireRole("admin"), deleteProfile);

export default router;

