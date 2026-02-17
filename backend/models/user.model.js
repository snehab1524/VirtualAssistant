import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    username:{
        type:String, 
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    assistantName:{
        type:String,
        default:"Jarvis",
    },
    assistantImage:{
        type:String,
    },
    history:[{type:String}],
},{
    timestamps:true,});
const User = mongoose.model("User", userSchema);
export { User };
export default User;