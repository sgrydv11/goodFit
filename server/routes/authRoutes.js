import express from "express";
import { register, login } from "../controllers/authController.js";
import { loginSchema, registerSchema, validateBody } from "../validations/authValidation.js";

const router = express.Router();

// Public auth routes with Zod validation
router.post("/register", validateBody(registerSchema), register);
router.post("/login", validateBody(loginSchema), login);

export default router;

