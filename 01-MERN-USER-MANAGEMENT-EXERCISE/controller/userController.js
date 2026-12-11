const service=require("../service/userServices");
exports.addUser=async(req,res,next)=>{try{const user=await service.addUser(req.body);res.status(201).json({success:true,message:"User created successfully",data:user});}catch(e){next(e);}};
exports.getAllUsers=async(req,res,next)=>{try{const users=await service.getAllUsers();res.status(200).json({success:true,count:users.length,data:users});}catch(e){next(e);}};
exports.getAUser=async(req,res,next)=>{try{const user=await service.getAUser(req.params.id);res.status(200).json({success:true,data:user});}catch(e){next(e);}};
exports.updateUser=async(req,res,next)=>{try{const user=await service.updateUser(req.params.id,req.body);res.status(200).json({success:true,message:"User updated successfully",data:user});}catch(e){next(e);}};
exports.deleteUser=async(req,res,next)=>{try{await service.deleteUser(req.params.id);res.status(200).json({success:true,message:"User deleted successfully"});}catch(e){next(e);}};
