import {schema} from "mongoose";
const userschema = new schema (
    {
        firstName:{
            type:String,
            required:true,
            minlength:2,
            maxlength:20
        },

        lastName:{
            type:String,
            required:true,
            minlength:2,
            maxlength:20
        },

        email:{
            type:String,
            required:true,
            minlength:2,
            maxlength:200,
            unique:true
        },

        password:{
            type:String,
            required: function () {
      return this.provider === "system";
            minlength:10      
        },
        gender: {
            type:String,
            default: Gender.male,
            enum:Object.values(Gender)
        },
        isEmailConfirmed:{
            type: Boolean,
            default: false
        },
        age: Number,
        credintials_changed_at: Date,

        DeletedAt: {
            type: date,
        }

        role:{
            type: Number,
            enum: Object.values(role.enum),
            defualt: RoleEnum.USER,
        }
        phone: {
            type: String,
            requird: true,
        }
        provider: {
            type: Number,
            enum: Object.values(provider.enum),
            defualt: providersEnum.SYSTEM,
        }

    } ,
    {
        timestamp:true,
        toJSON:{
            virtual:true,
            getters:true
        },
        toObject:{
            virtual:true,
            getters:true
        },
        strictquery:true,
        strict:true,
        ValidateBeforeSave:true,
        optimisticConcurrancy:true
})

userschema.virtual('username')
.set(function(value)){
    const[firstname , lastname] = value.split(' ')
    this.set("firstname",firstname)
    this.set("lastname",lastname)
})
.get(function () {
    return `${this.firstNme} ${this.lastname}`
})

export const usermodel = models.user || model('user',userschema)