import bcrypt from "bcryptjs";
import { ApiError } from "../../utils/ApiError.js";
import { generateOtp, saveOtp } from "../../utils/otp.js";
import { sendMail, otpEmailTemplate } from "../../utils/mailer.js";
import { ROLES } from "../../constants/roles.js";
import { uploadToCloudinary } from "../../config/cloudinary.js";
import { findUserByEmail, getRoleIdByName, insertUser } from "./auth.repository.js";

export const registerService = async ({ name, email, password, phone }, file) => {
  const existing = await findUserByEmail(email);
  if (existing) throw new ApiError(409, "Email already registered");

  const roleId = await getRoleIdByName(ROLES.CUSTOMER);
  if (!roleId) throw new ApiError(500, `Role "${ROLES.CUSTOMER}" not found in database`);

  const passwordHash = await bcrypt.hash(password, 12);

  let profilePicture = null;
  if (file) {
    const uploaded = await uploadToCloudinary(file.buffer, "ecommerce/avatars");
    profilePicture = uploaded.secure_url;
  }

  const id = await insertUser({ roleId, name, email, phone, passwordHash, profilePicture });

  const otp = generateOtp();
  await saveOtp(email, otp);
  await sendMail({
    to: email,
    subject: "Verify your email",
    html: otpEmailTemplate(name, otp),
  });

  return { id, name, email, profilePicture };
};
