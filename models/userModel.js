const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{type:String},
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true},
    mobile_number:{type:String, required:true, unique:true},
    aadhar_number:{type:Number, unique:true},
    dob:{type:String},
    isAadharVerified:{type:Boolean, default:false},
    address: {
        vill:{type:String},
        po:{type:String},
        city:{type:String},
        state:{type:String},
        country:{type:String, default:"India"},
        pincode:{type:Number}
    },
    isActive:{type:String, enum:["Active", "Inactive", "Blocked"]}
}, {timestamps:true})

module.exports =  mongoose.model('user', userSchema)