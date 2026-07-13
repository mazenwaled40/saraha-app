import { userModel } from './usermodule.js'; 
import bcrypt from 'bcrypt'; 
import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken'; 
import { generateToken, verifyToken } from './token.js';
import joi from 'joi'
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID); 

export const signupservice = async (req,res,next) =>{

const {username, email, password, Gender, age} = req.body;
  const validationRes = signupschema.validate{req.body,{ abortEarly: false }}
if(validationRes.error){
    returnBadReqException{validationres.error}
}
}


    const isEmailExist = await userModel.findOne({ email });
    
    if (isEmailExist) {
        throw new Error("email already exists"); 
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username, 
        email, 
        password: hashedPassword, 
        age, 
        gender: Gender 
    });

    return {
        data: user
    };
};

export const login = async (req, res, next) => {
    const { email, password } = req.body;
    const loginschema = joi.object({
        email:joi.string().email().required(),
        password:joi.string().min(8).max(20).required()

    })
const validationRes = loginBodySchema.validate(req.body, { abortEarly: false })
console.log({ validationRes });
if(validationRes.error){
    returnBadRequestExeption(validationRes.error)
}

    const user = await userModel.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "Invalid password or email" });
    }

    const matchedPassword = await bcrypt.compare(password, user.password);
    if (!matchedPassword) {
        return res.status(400).json({ message: "Invalid password or email" });
    }

    const token = generateToken(
        { _id: user._id, email: user.email }, 
        process.env.SECRET_KEY,
        { expiresIn: "10m" } 
    );

    const refreshToken = generateToken(
        { _id: user._id, email: user.email },
        process.env.SECRET_REFRESH_KEY,
        { expiresIn: "7d" } 
    );

    return successResponse({
        res,
        message: "user login successfully",
        data: {
            refreshToken: refreshToken,
            accessToken: token
        }
    });
};

export const profile = async (req, res, next) => {
    const token = req.headers.authorization;
    console.log({ token });
    
    const payload = verifyToken(token, process.env.SECRET_KEY);
    console.log({ payload });
    
    const userId = payload._id;
    const user = await userModel.findById(userId); 
    if (!user) {
        return res.status(404).json({ message: "user not found" });
    }
    
    return successResponse({
        res,
        message: "Done",
        data: {
            user: user 
        }
    });
};

export const sociallogin = async (req, res, next) => {
    try {
        const { idtoken } = req.body; 
        
        const ticket = await client.verifyIdToken({
            idToken: idtoken,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();
        const { email, family_name: lastname, given_name: firstname } = payload;

        let user = await userModel.findOne({ email });
        
        if (user) {
            if (user.provider === "system") {
                return res.status(400).json({ message: "use system login" });
            }
        } else {
            user = await userModel.create({
                username: `${firstname}_${lastname}`,
                email,
                provider: "google" 
            });
        }

        const token = generateToken(
            { _id: user._id, email: user.email },
            process.env.SECRET_KEY,
            { expiresIn: "10m" }
        );

        const refreshToken = generateToken(
            { _id: user._id, email: user.email },
            process.env.SECRET_REFRESH_KEY,
            { expiresIn: "7d" }
        );

        return successResponse({
            res,
            message: "user login successfully",
            data: {
                refreshToken: refreshToken,
                accessToken: token
            }
        });

    } catch (error) {
        return res.status(500).json({ message: "Google Auth Error", error: error.message });
    }
};