import asyncHandler from "../../utils/asyncHandler.js";
import { sendResponse } from "../../utils/ApiResponse.js";
import { registerService } from "./auth.service.js";

export const register = asyncHandler(async (req, res) => {
  const user = await registerService(req.body, req.file);
  sendResponse(res, 201, "Registration successful. Please verify your email.", user);
});
