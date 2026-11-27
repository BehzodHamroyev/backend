const logger=function(req,res,next){
    console.log("Request received at:", req.requestTime);
    next()
}

module.exports=logger