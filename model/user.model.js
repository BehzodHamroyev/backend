const {model, Schema}=require("mongoose")


const userScheme=new Schema({
    email:{type:"string",require:true,uniqiu:true},
    password:{type:"string",require:true},
    isActive:{type:"boolean",default:false}
},{ timestamps:true})


module.exports=model("User",userScheme)