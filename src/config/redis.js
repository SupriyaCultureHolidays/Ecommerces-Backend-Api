import Redis from "ioredis";
import { env } from "./env.js";

const redis = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
  lazyConnect: true,
});

export const connectRedis = async () => {
  await redis.connect();
  console.log(`Redis connected: ${env.REDIS_HOST}:${env.REDIS_PORT}`);
};

redis.on("error", (err) => console.error("Redis error:", err.message));

export default redis;
