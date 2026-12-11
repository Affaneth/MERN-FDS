const bcrypt=require("bcryptjs");
const mongoose=require("mongoose");
const {User,passwordRegex}=require("../model/userSchema");
function badRequest(message,details){const e=new Error(message);e.statusCode=400;if(details)e.details=details;return e;}
function validate(data,partial=false){const errors=[];const has=k=>Object.prototype.hasOwnProperty.call(data,k);
 if((!partial||has("name"))&&(typeof data.name!=="string"||!data.name.trim()))errors.push("Name is required and cannot be empty");
 if((!partial||has("email"))&&(typeof data.email!=="string"||!/^\S+@\S+\.\S+$/.test(data.email.trim())))errors.push("Please provide a valid email address");
 if((!partial||has("password"))&&(typeof data.password!=="string"||!passwordRegex.test(data.password)))errors.push("Password must be at least 8 characters and contain an uppercase letter, a lowercase letter and a special character");
 if((!partial||has("age"))&&(data.age===undefined||data.age===null||data.age===""||!Number.isInteger(Number(data.age))||Number(data.age)<18))errors.push("Age must be 18 or above and must be an integer");
 if(has("role")&&!['USER','ADMIN'].includes(data.role))errors.push("Role must be USER or ADMIN");
 const allowed=['name','email','password','age','role'];const unknown=Object.keys(data).filter(k=>!allowed.includes(k));if(unknown.length)errors.push(`Unknown field(s): ${unknown.join(', ')}`);
 if(errors.length)throw badRequest("Validation failed",errors);
}
function checkId(id){if(!mongoose.isValidObjectId(id))throw badRequest("Invalid user id");}
async function addUser(data){validate(data);const password=await bcrypt.hash(data.password,10);return User.create({name:data.name.trim(),email:data.email.trim().toLowerCase(),password,age:Number(data.age),role:data.role||'USER'});}
async function getAllUsers(){return User.find().select('-password').sort({createdAt:-1});}
async function getAUser(id){checkId(id);const u=await User.findById(id).select('-password');if(!u){const e=new Error('User not found');e.statusCode=404;throw e;}return u;}
async function updateUser(id,data){checkId(id);if(!data||!Object.keys(data).length)throw badRequest('Validation failed',['Request body cannot be empty']);validate(data,true);const updates={...data};if('name'in updates)updates.name=updates.name.trim();if('email'in updates)updates.email=updates.email.trim().toLowerCase();if('age'in updates)updates.age=Number(updates.age);if('password'in updates)updates.password=await bcrypt.hash(updates.password,10);const u=await User.findByIdAndUpdate(id,updates,{new:true,runValidators:true,context:'query'}).select('-password');if(!u){const e=new Error('User not found');e.statusCode=404;throw e;}return u;}
async function deleteUser(id){checkId(id);const u=await User.findByIdAndDelete(id);if(!u){const e=new Error('User not found');e.statusCode=404;throw e;}}
module.exports={addUser,getAllUsers,getAUser,updateUser,deleteUser};
