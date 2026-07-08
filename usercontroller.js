import{ router } from "express";



router.post('/signup',async(req,res)=>{
    const {username,email,password,age,gender} = req.body,
    const{data} = await signupservices({username,email,password,age,gender})


})

return success res({
    res,
    data,
    status
})