import Joi from "joi";

export const createContactSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    "any.required": "missing required name field",
    "string.empty": "name cannot be empty",
  }),
  email: Joi.string().email().required().messages({
    "any.required": "missing required email field",
    "string.email": "email must be a valid email",
  }),
  phone: Joi.string().min(5).max(30).required().messages({
    "any.required": "missing required phone field",
    "string.empty": "phone cannot be empty",
  }),
});

export const updateContactSchema = Joi.object({
  name: Joi.string().min(2).max(50),
  email: Joi.string().email(),
  phone: Joi.string().min(5).max(30),
})
  .min(1)
  .messages({
    "object.min": "Body must have at least one field",
  });
