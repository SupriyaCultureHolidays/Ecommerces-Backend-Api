import "dotenv/config";

const _require = (key) => {
  const val = process.env[key];
  if (!val) throw new Error(`Missing required env variable: ${key}`);
  return val;
};

export const env = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || "development",

  DB_HOST: _require("DB_HOST"),
  DB_PORT: Number(process.env.DB_PORT) || 3306,
  DB_USER: _require("DB_USER"),
  DB_PASSWORD: _require("DB_PASSWORD"),
  DB_NAME: _require("DB_NAME"),

  JWT_ACCESS_SECRET: _require("JWT_ACCESS_SECRET"),
  JWT_REFRESH_SECRET: _require("JWT_REFRESH_SECRET"),
  JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES || "15m",
  JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES || "7d",

  REDIS_HOST: process.env.REDIS_HOST || "127.0.0.1",
  REDIS_PORT: Number(process.env.REDIS_PORT) || 6379,
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || undefined,

  MAIL_HOST: process.env.MAIL_HOST || "smtp.gmail.com",
  MAIL_PORT: Number(process.env.MAIL_PORT) || 587,
  MAIL_USER: _require("MAIL_USER"),
  MAIL_PASS: _require("MAIL_PASS"),
  MAIL_FROM: process.env.MAIL_FROM || "E-Commerce <no-reply@ecommerce.com>",

  OTP_EXPIRES_IN_MINUTES: Number(process.env.OTP_EXPIRES_IN_MINUTES) || 5,

  CLOUDINARY_CLOUD_NAME: _require("CLOUDINARY_CLOUD_NAME"),
  CLOUDINARY_API_KEY: _require("CLOUDINARY_API_KEY"),
  CLOUDINARY_API_SECRET: _require("CLOUDINARY_API_SECRET"),
};
