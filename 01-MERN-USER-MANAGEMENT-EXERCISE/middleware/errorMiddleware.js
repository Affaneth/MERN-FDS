function errorMiddleware(err,req,res,next){let status=err.statusCode||500;let message=err.message||'Server Error';let errors=err.details;
 if(err.code===11000){status=409;message='Email already exists';errors=undefined;}
 else if(err.name==='ValidationError'){status=400;message='Validation failed';errors=Object.values(err.errors).map(x=>x.message);}
 else if(err.name==='CastError'){status=400;message='Invalid user id';}
 else if(status===500){message='Server Error';}
 const body={success:false,message};if(errors&&errors.length)body.errors=errors;res.status(status).json(body);
}
module.exports=errorMiddleware;
