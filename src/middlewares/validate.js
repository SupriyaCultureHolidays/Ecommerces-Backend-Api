import { ApiError } from "../utils/ApiError.js";

// usage: validate(myZodSchema)
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const errors = result.error.errors.map(({ path, message }) => ({
      field: path.join("."),
      message,
    }));
    return next(new ApiError(422, "Validation failed", errors));
  }
  req.body = result.data; // replaces body with parsed+sanitized data
  next();
};

export default validate;
