import { usermodel } from './usermodule.js';
import{encrypt}from
export const signupservice = async({username,email,password,Gender,age})=>{
    const isEmailExist = await usermodel.findone({email})
    isEmailExist(isEmailExist){
        errorRes({message : "email is already exist"});
    }
}

const user = await usermodel.create({
    username , email , password , age , gender

})
return {
    data: user
}

export const login = async(req, res, next)=>{
    const{email,password}=req.body;

    const user = await user.findOne({ email });
    if(!user){
        return BadRequestException("Invalid password pr email");
    }

    const matchedPassword = await compare(password, user.password);
    if(!matchedPassword) {
        return BadRequestException("Invalid password or Email");
    }
    const token = generateToken({
        _id: user.id,
        email: user.email
    },

    process.env.SECRET_KEY,
    {
        expiresIn: "10M"
    } 
)


const refreshToken = generateToken({
        _id: user.id,
        email: user.email
    },
    proccess.env.SECRET_REFRESH_KEY,
    {
        expiressIn: "7D"
    }

return successResponse({
    res,
    message: "user login successfully",
    data:{
        refreshToken:token,
        accessToken: token
    },
});

}

export const profile = async (req, res, next) =>{
    const token = req.headers.authorization
    console.log({ token })
    const payload = verifyToken(token, proccess.env.SECRET_KEY)
    console.log({payload});
    const userId = payload._id
    const user = await user.findById(id)
    if(!user){
        return NotFoundExpection("user not found")
    }
    return successResponse({
        res,
        message:"Done",
        data:{
            user:req.user 
        }
    })
}