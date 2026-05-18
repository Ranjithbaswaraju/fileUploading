const express=require("express")
const app=express()
const port=3000
const fileRoutes=require("./Routes/fileRoutes")
const userRoutes=require("./Routes/authRoutes")
const ConnectDB = require("./db_configue/db")

app.use(express.json())
app.use(express.urlencoded({extended: true}))


app.use("/api",fileRoutes)
app.use("/api",userRoutes)

ConnectDB()

app.listen(port,(req,res)=>{
    console.log(`server running at ${port}`)
})