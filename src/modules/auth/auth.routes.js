import { Router } from "express";
import validate from "../../middlewares/validate.js";
import { authLimiter } from "../../middlewares/rateLimiter.js";
import { uploadSingle } from "../../middlewares/upload.js";
import { registerSchema, verifyEmailSchema } from "./auth.schema.js";
import { register, verify_Otp } from "./auth.controller.js";

const router = Router();

router.post(
  "/register",
  authLimiter,
  uploadSingle("profile_picture"),
  validate(registerSchema),
  register
);

router.post("/verify-otp", validate(verifyEmailSchema), verify_Otp)

export default router;
