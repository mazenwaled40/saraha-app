import crypro from 'node:crypto'
const IV LENGTH = 16;
const ENCRYPTION_SECURITY_KEY = Buffer.from('1234569875sjfghatbcnakjhsgkljhgf');

export const encrypt = (text)=>{
const iv = crypto.randomBytes(IV_LENGTH)
const cipher = crypto.createchipheriv("aes_256_cbc" , ENCRYPTION_SECURITY_KEY , iv)//chipher خليتو يعمل 
//وبعد كده اديتو الالجورزم + ال iv اللي اتعملو create

let encryptedData = chipher.update('text' , 'utf_8' , 'hex')// لازم تتعمل hex
encryptedData += chipher.final(text)

return'${iv.tostring('hex')}:${encryptedData}';


}


export const decrepted =  (encryptedData) =>{
 const [iv , encrypted text]=encrptedData.split(':')
 const binaryLikeIv = buffer from(iv 'hex')
 const dechiper = crypto.createdichiperiv(aes_256_cbc" , ENCRYPTION_SECURITY_KEY , BinaryLikeiv)

let decryptedData = dechiper.update(encryptedtext,'hex',utf_8 )
decryptedData += dechiper.final('utf_8')

}