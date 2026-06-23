import asyncHandler from "../../utils/asyncHandler.js";
import { sendResponse } from "../../utils/ApiResponse.js";
import { registerService, verifyOtpService } from "./auth.service.js";

export const register = asyncHandler(async (req, res) => {
  const user = await registerService(req.body, req.file);
  sendResponse(res, 201, "Registration successful. Please verify your email.", user);
});

export const verify_Otp = asyncHandler(async(req, res)=>{
  const otp = await verifyOtpService(req.body);
  if(!otp) sendResponse(res, 400, "Invalid or expired OTP.")
  sendResponse(res, 200, "OTP verified successfully.", otp);
})
