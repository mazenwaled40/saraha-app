

export const validation = (schema) =>{
return (req,res,next) =>{

    const data = object.keys(schema);
    const validationerror = [];

    data.forEach(ele => { // بعمل لوب علي body w params w query عشان اجمع كل الايرورز
if(schema[ele]){
    const validationRes = schema[ele].validate(req[ele], { abortEarly: false });
    if(validationRes.error){
        validation.Errors.push(validationRes.error);
    }

}
})
if (validationErrors.length>0){// ده عشان لو في ايرور يعمل ال كونديشن ده
    return res.status(400).json({
        success:false,
        message:"validation Error",
        error: validationErrors
    });
}
next();
};
};