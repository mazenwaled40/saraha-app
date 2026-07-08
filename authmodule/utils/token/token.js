import jwt from "jsonwebtoken"

export const generatetoken = (payload , secretkkey , option={})=>{
const token = jwt.sign(payload , secretkey , option)
return token
}

export const verifytoken = (token, secretkey, option ={})>{
    const payload = jwt.verify(token, secretkey, option)
    return payload
}

