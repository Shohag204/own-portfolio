import Joi from "joi";

const emailValidation = Joi.string()
  .trim()
  .lowercase()
  .email({ tlds: { allow: false } })
  .required()
  .messages({
    "string.email": "Please provide a valid email address",
    "string.empty": "Email is required",
    "any.required": "Email field is mandatory",
  });

const passwordValidation = Joi.string().min(8).max(128).required().messages({
  "string.empty": "Password is required",
  "string.min": "Password must be at least 8 characters",
  "string.max": "Password cannot exceed 128 characters",
  "any.required": "Password is mandatory",
});

const strongPasswordValidation = Joi.string()
  .min(8)
  .max(128)
  .pattern(
    new RegExp(
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#])[A-Za-z\\d@$!%*?&#]",
    ),
  )
  .required()
  .messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 8 characters",
    "string.max": "Password cannot exceed 128 characters",
    "string.pattern.base":
      "Password must include uppercase, lowercase, number, and special character (@$!%*?&#)",
    "any.required": "Password is mandatory",
  });

export const userLoginValidation = Joi.object({
  email: emailValidation,
  password: passwordValidation,
});

export const userRegisterValidation = Joi.object({
  fullName: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .pattern(new RegExp("^[a-zA-z\\s]+$"))
    .required()
    .messages({
      "string.empty": "Full Name is required",
      "string.min": "Name must be at least 3 characters",
      "string.max": "Name cannot exceed 50 characters",
      "string.pattern.base": "Name can only contain letters and spaces",
      "any.required": "Name is mandatory",
    }),

  email: emailValidation,
  password: strongPasswordValidation,
  confirmPassword: Joi.string().valid(Joi.ref("password")).required().messages({
    "any.only": "Passwords do not match",
    "string.empty": "Please confirm your password",
    "any.required": "Password confirmation is required",
  }),
});
