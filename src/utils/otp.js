import redis from "../config/redis.js";
import { env } from "../config/env.js";

export const generateOtp = () =>
  String(Math.floor(100000 + Math.random() * 900000));

const redisKey = (email) => `otp:${email}`;

export const saveOtp = (email, otp) =>
  redis.set(redisKey(email), otp, "EX", env.OTP_EXPIRES_IN_MINUTES * 60);

export const verifyOtp = async (email, otp) => {
  const stored = await redis.get(redisKey(email));
  return stored === otp;
};

export const deleteOtp = (email) => redis.del(redisKey(email));
