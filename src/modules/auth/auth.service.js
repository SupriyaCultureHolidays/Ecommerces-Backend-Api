import bcrypt from "bcryptjs";
import { ApiError } from "../../utils/ApiError.js";
import { deleteOtp, generateOtp, saveOtp, verifyOtp } from "../../utils/otp.js";
import { sendMail, otpEmailTemplate } from "../../utils/mailer.js";
import { ROLES } from "../../constants/roles.js";
import { uploadToCloudinary } from "../../config/cloudinary.js";
import { findUserByEmail, getRoleIdByName, insertUser, updateUnverifiedUser, markEmailVerified } from "./auth.repository.js";

export const registerService = async ({ name, email, password, phone }, file) => {
  const existing = await findUserByEmail(email);

  if (existing?.is_email_verified) throw new ApiError(409, "Email already registered");

  const passwordHash = await bcrypt.hash(password, 12);

  let profilePicture = null;
  if (file) {
    const uploaded = await uploadToCloudinary(file.buffer, "ecommerce/avatars");
    profilePicture = uploaded.secure_url;
  }

  let id;
  if (existing) {
    // unverified user — update their details and resend OTP
    await updateUnverifiedUser({ name, email, phone, passwordHash, profilePicture });
    id = existing.id;
  } else {
    const roleId = await getRoleIdByName(ROLES.CUSTOMER);
    if (!roleId) throw new ApiError(500, `Role "${ROLES.CUSTOMER}" not found in database`);

    id = await insertUser({ roleId, name, email, phone, passwordHash, profilePicture });
  }

  const otp = generateOtp();
  await saveOtp(email, otp);
  await sendMail({
    to: email,
    subject: "Verify your email",
    html: otpEmailTemplate(name, otp),
  });

  return { id, name, email, profilePicture };
};


export const verifyOtpService = async ({ email, otp }) => {
  const result = await verifyOtp(email, otp);
  if (!result) return false;

  await deleteOtp(email);
  await markEmailVerified(email);
  return true;
};
