import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import postRoutes from "./routes/posts.routes.js"
import userRoutes from "./routes/user.routes.js"
import ExpressError from "../utils/Expresserror.js"
dotenv.config()
const app=express()
app.use(cors())
app.use(express.json())
app.use(postRoutes)
app.use(userRoutes)
app.use(express.static('uploads'))
app.use((req,res,next,err)=>{
  let {statusCode=500,message="something went wrong"}=err
  res.status(statusCode).json({message:message})
})
const start=async()=>{
  const connectDB=await mongoose.connect("mongodb+srv://suknesaraswati8_db_user:eOHUjm0wKYYjIC10@socialmedia.pu5p0nm.mongodb.net/")
  app.listen(8080,()=>{
    console.log("server is running on port 8080")
  })
}
start()

