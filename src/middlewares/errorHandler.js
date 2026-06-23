import { ApiError } from "../utils/ApiError.js";

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message    = err.message   || "Internal Server Error";
  let errors     = err.errors    || [];

  // MySQL duplicate entry
  if (err.code === "ER_DUP_ENTRY") {
    statusCode = 409;
    message    = "Resource already exists";
  }

  // JWT errors
  if (err.name === "JsonWebTokenError")  { statusCode = 401; message = "Invalid token"; }
  if (err.name === "TokenExpiredError")  { statusCode = 401; message = "Token expired";  }

  if (process.env.NODE_ENV === "development") {
    console.error(`[${req.method}] ${req.path} →`, err);
  }

  return res.status(statusCode).json({ success: false, message, errors });
};

export default errorHandler;
