import joi from "joi";

const GenderEnums = { MALE: 1, FEMALE: 2 }; 

export const signUpSchema = {
    body: joi.object({
        username: joi.string().min(5).max(20).required(),
        email: joi.string().email().required(),
        password: joi.string().min(5).max(20).required(),
        confirmPassword: joi.string().valid(joi.ref("password")).required(),
        Gender: joi.number().valid(...Object.values(GenderEnums)).required(),
        age: joi.number().integer().min(15).max(90).required() 
    })
};

export const loginSchema = {
    body: joi.object({
        email: joi.string().email().required(),
        password: joi.string().min(5).max(20).required()
    })
};