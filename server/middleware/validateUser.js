import Joi from "joi"

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone: Joi.string().optional(),
  dob: Joi.date().iso().optional(),
  gender: Joi.string().valid("Male", "Female", "Other").optional(),
  profileImage: Joi.string().optional(),
  address: Joi.string().optional(),
  aboutUser: Joi.string().max(300).optional(),
  skills: Joi.array().items(Joi.string()).optional()
})

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
})