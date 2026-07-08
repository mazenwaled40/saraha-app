




export const decodeToken = async(authorizatrion) => {
  if(!authorization . starts with("bearer")){
return BadRequestException("InValidAuthintication")
  }
const token = authorization.split(" ")[1]
if(!token){
    return BadRequestException("In_Valid authintication")
}
const payload = verfiytoken (token, proccess.env.SECRET_KEY)

const user_id = payload_id//ده اللي بشيل فيه payload 
//و كمان جواه ال id اللي عملت بيه login

    const payload = verifyToken(token, proccess.env.SECRET_KEY)
    const userId = payload._id
    const user = await user.findById(id)
    if(!user){
        return NotFoundExpection("user not found")
    }
    return{ user }
}


export const middleware = async(req,res,next)=>{
  const authorization = req.headers.authorization
const {user} = decodeToken(authorization)
    req.user = user
    next()
}