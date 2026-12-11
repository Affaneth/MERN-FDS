const mongoose=require("mongoose");
const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;
const userSchema=new mongoose.Schema({
 name:{type:String,required:[true,"Name is required"],trim:true,minlength:[1,"Name cannot be empty"]},
 email:{type:String,required:[true,"Email is required"],trim:true,lowercase:true,match:[emailRegex,"Please provide a valid email address"],unique:true},
 password:{type:String,required:[true,"Password is required"],select:false},
 age:{type:Number,required:[true,"Age is required"],min:[18,"Age must be 18 or above"],validate:{validator:Number.isInteger,message:"Age must be an integer"}},
 role:{type:String,enum:{values:["USER","ADMIN"],message:"Role must be USER or ADMIN"},default:"USER"}
},{timestamps:true});
userSchema.index({email:1},{unique:true});
module.exports={User:mongoose.model("User",userSchema),passwordRegex};
