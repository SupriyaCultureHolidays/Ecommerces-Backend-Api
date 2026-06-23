import { Router } from "express";
import validate from "../../middlewares/validate.js";
import { authLimiter } from "../../middlewares/rateLimiter.js";
import { uploadSingle } from "../../middlewares/upload.js";
import { registerSchema } from "./auth.schema.js";
import { register } from "./auth.controller.js";

const router = Router();

router.post(
  "/register",
  authLimiter,
  uploadSingle("profile_picture"),
  validate(registerSchema),
  register
);

export default router;
