import mongoose from "mongoose";

const userShema = new mongoose.Schema({
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    role:{type:String,required:true}
},{timestamps:true});

const User = mongoose.models.user || mongoose.model('user',userShema);

export default User;