const mongoose=require("mongoose")
const dotenv=require("dotenv")
dotenv.config()

const MONGO_URL=process.env.MONGO_URL
console.log(MONGO_URL)

const ConnectDB=async(req,res)=>{
    try{
        await mongoose.connect(MONGO_URL,{dbName:"Database"})
        console.log("Database connected successfully")

    }
    catch(err){
        
        console.log(err)
    }
}

module.exports=ConnectDB