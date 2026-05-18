const express=require("express")
const { loginApi, signupApi } = require("../Controllers/authController")
const router=express.Router()

router.post("/login",loginApi)
router.post("/signup",signupApi)


module.exports=router