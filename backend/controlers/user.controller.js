import User from "../models/user.model.js"
import bcrypt from 'bcrypt'
import Profile from "../models/profile.model.js"
import crypto from 'crypto';
import PDFDocument from 'pdfkit'
import fs from 'fs'
export const activeCheck=async(req,res)=>{
  return res.status(200).json({message:"Running"})
}

const convertUserDataTOPDF=async (userData)=>{
    const doc=new PDFDocument();
    const outputPath=crypto.randomBytes(32).toString('hex')+"pdf";
    const stream=fs.createWriteStream("uploads/"+outputPath)

    doc.pipe(stream)
    doc.image(`uploads/${userData.userId.profilePicture}`,{align:'center',width:100})
    doc.fontSize(14).text(`Name:${userData.userId.name}`)
    doc.fontSize(14).text(`Username:${userData.userId.username}`)
    doc.fontSize(14).text(`Email: ${userData.userId.email}`)
    doc.fontSize(14).text(`Bio: ${userData.userId.bio}`)
    doc.fontSize(14).text(`Current Position: ${userData.currentPost}`)

    doc.fontSize(14).text("past work: ")
    userData.pastWork.forEach((work,index)=>{
      doc.fontSize(14).text(`company Name:${work.company}`);
      doc.fontSize(14).text(`Position: ${work.position}`)
      doc.fontSize(14).text(`years: ${work.years}`)
    })
    doc.end()
    return outputPath
}

export const register =async(req,res)=>{
  try{
    const {name,email,password,username}=req.body
    if(!name || !email ||!password ||!username) return res.status(400).json({message:"Please fill all the fields"})
    const user=await User.findOne({email}) 
    if(user) return res.status(400).json({message:"User already Exist"})

    const hashedPassword=await bcrypt.hash(password,10)  
    const newUser=new User({
      name,
      email,
      username,
      password:hashedPassword
    })
    await newUser.save()
    const profile=new Profile({ userId:newUser._id })
    await profile.save()
    return res.json({message:"User Registered Successfully"})
  
  }catch(err){
    return res.status(500).json({message:err.message})
}
}

export const login=async(req,res)=>{
  try{
    const {email,password}=req.body;
    if(!email || !password) return res.status(400).json({message:"Please fill all the fields"})
    const user=await User.findOne({email})
    if(!user) return res.status(404).json({message:"User not found"})
    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch) return res.status(400).json({message:"Invalid Credentials"})
      const token=crypto.randomBytes(32).toString("hex")
      await User.updateOne({_id:user._id},{token})
    return res.json({token})
  }catch(err){
    return res.status(500).json({message:err.message})
  }

}

export const uploadProfilePicture=async(req,res)=>{
  const {token}=req.body;
  try{
    const user= await User.findOne({token})
    if(!user) return res.status(404).json({message:"User not found"})
       
    user.profilePicture=req.file.filename;
    await user.save()
    return res.json({message:"Profile Picture Uploaded Successfully"})
  }catch(err){
    return res.status(500).json({message:err.message})
  }
}

export const updateUserProfile=async(req,res)=>{
  try{
    const {token,...newUserData}=req.body;
    const user=await User.findOne({token})
    if(!user)return res.status(404).json({message:"User not found"})
    const {username,email}=newUserData;  
    const existingUser=await User.findOne({$or:[{username},{email}]})

    if(existingUser){
      if(existingUser && String(existingUser._id)!==String(user._id)){
        return res.status(400).json({message:"Username or Email already exists"})
      }
    }
    Object.assign(user,newUserData)
    await user.save()
    return res.json({message:"User Profile Updated Successfully"})
  }catch(err){
    return res.status(500).json({message:err.message})
  }
}

export const getUserAndProfile=async(req,res)=>{
  try{
     const {token}=req.body;
     const user=await User.findOne({token})
     if(!user) return res.status(404).json({message:"User not found"})

     const userProfile=  await Profile.findOne({userId:user._id}).populate("userId","name email username profilePicture")
      return res.json({user:userProfile})
  }
  catch(err){
    return res.status(500).json({message:err.message})
  }
}


export const updateProfileData=async(req,res)=>{
  try{
    const {token,...newProfileData}=req.body;
    const user= await User.findOne({token})
    if(!user) return res.status(404).json({message:"User not found"})
    const UserProfile  =await Profile.findOne({userId:user._id})
   Object.assign(UserProfile,newProfileData)
   await UserProfile.save()
    
  }catch{
     return res.status(500).json({message:error.message})
  }
}

export const getALLUserProfile=async(req,res)=>{
  try{
    const profiles=await Profile.find().populate('userId','name username email profilePicture')
    return res.json({profiles})
  }catch(err){
    return res.status(500).json({message:err.message})
  }
}


export const downloadProfile=async(req,res)=>{
  const user_id=req.query.id;
  const userProfile=await Profile.findOne({userId:user_id})
  .populate('userId','name username email profilePicture')

  let outputPath=await convertUserDataTOPDF(userProfile);
  return res.json({"message":outputPath})

}