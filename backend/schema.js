import Joi from "joi"
export const UserSchema=Joi.object({
  User:Joi.object({

    name:Joi.string().required().min(3).max(50),
    username:Joi.string().required().min(3).max(30),
    email:Joi.string().email().required(),
    password:Joi.string().min(8).required(),
    
  }).required()
})

export const LoginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});
 