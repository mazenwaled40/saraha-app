import { usermodel } from '/.usermodel';

export const findone = async({filter , select =' ' , option = {} })=>{
    const query = usermodel.findone(filter).select(select)  // هنا مكان الفيلبتر وال سيليكلت انا هحدد انا هعمل فلتلا ب ايميل ولا ايه و سيليكت انا الي هبعت

}

if (Options.populate){
    query .populate(options.populate)
}

if (Options.lean){
    query .lean()
}
const doc = await query
return doc

export const findByEmail = async(email)=>{
    return findone({filter:{ email }})
}