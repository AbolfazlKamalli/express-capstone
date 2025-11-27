const { body, validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

/**
 * Validation rules for user creation and update
 */
const userValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a string")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Must be a valid email address")
    .normalizeEmail(),
];

/**
 * Validation rules for user update (fields are optional)
 */
const userUpdateValidationRules = [
  body("name")
    .optional()
    .trim()
    .isString()
    .withMessage("Name must be a string")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Must be a valid email address")
    .normalizeEmail(),
];

/**
 * Middleware to check validation results
 * Returns detailed error messages if validation fails
 */
const checkValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = new AppError("Validation failed", 400);
    error.details = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
      value: err.value,
    }));
    return next(error);
  }

  next();
};

// Legacy validation for backward compatibility
const validateUser = (req, res, next) => {
  const { name, email } = req.body;

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return next(new AppError("Valid name is required", 400));
  }

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return next(new AppError("Valid email is required", 400));
  }

  next();
};

module.exports = {
  validateUser,
  userValidationRules,
  userUpdateValidationRules,
  checkValidation,
};
