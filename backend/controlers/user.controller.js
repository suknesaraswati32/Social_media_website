import User from "../models/user.model.js"
import bcrypt from 'bcrypt'
import Profile from "../models/profile.model.js"
import crypto from 'crypto';
import PDFDocument from 'pdfkit'
import fs from 'fs'
import ConnectionRequest from "../models/connections.model.js";
import { OAuth2Client } from "google-auth-library";
export const activeCheck=async(req,res)=>{
  return res.status(200).json({message:"Running"})
}
const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID
);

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
  

}

export const login=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password) return res.status(400).json({message:"Please fill all the fields"})
    const user=await User.findOne({email})
    if(!user) return res.status(404).json({message:"User not found"})
    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch) return res.status(400).json({message:"Invalid Credentials"})
      const token=crypto.randomBytes(32).toString("hex")
      await User.updateOne({_id:user._id},{token})
    return res.json({token:token})

}

export const uploadProfilePicture=async(req,res)=>{
  const {token}=req.body;
    const user= await User.findOne({token})
    if(!user) return res.status(404).json({message:"User not found"})
       
    user.profilePicture=req.file.filename;
    await user.save()
    return res.json({message:"Profile Picture Uploaded Successfully"})
}

export const updateUserProfile=async(req,res)=>{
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
}

export const getUserAndProfile=async(req,res)=>{
     const token = req.query.token || req.body?.token;
     const user=await User.findOne({token})
     if(!user) return res.status(404).json({message:"User not found"})

     const userProfile=  await Profile.findOne({userId:user._id}).populate("userId","name email username profilePicture")
      return res.json({user:userProfile})
}


export const updateProfileData=async(req,res)=>{
    const {token,...newProfileData}=req.body;
    const user= await User.findOne({token})
    if(!user) return res.status(404).json({message:"User not found"})
    const UserProfile =await Profile.findOne({userId:user._id})
   Object.assign(UserProfile,newProfileData)
   await UserProfile.save()
    
}

export const getALLUserProfile=async(req,res)=>{
    const profiles=await Profile.find().populate('userId','name username email profilePicture')
    return res.json({profiles})
}


export const downloadProfile=async(req,res)=>{
  const user_id=req.query.id;
  const userProfile=await Profile.findOne({userId:user_id})
  .populate('userId','name username email profilePicture')

  let outputPath=await convertUserDataTOPDF(userProfile);
  return res.json({"message":outputPath})

}


export const sendConnectionRequest=async(req,res)=>{
  const {token,connectionId}=req.body
    const user=await User.findOne({token})
    if(!user){
      return res.status(404).json({message:"user not found"})
    }
     const connectionUser=await User.findOne({_id:connectionId})
     if(! connectionUser){
       return res.status(404).json({message:"connection User not found"})
     }
    const existingRequest=await ConnectionRequest.findOne(
      {
        userId:user._id,
        connectionId:connectionUser._id
      }      
    )
     
    if(existingRequest){
      return res.status(400).json({message:"request already sent"})
    }

    const request=new ConnectionRequest({
      userId:user._id,
      connectionId:connectionUser._id
    })
}

export const getMyConnectionsRequests=async(req,res)=>{
   const {token}=req.body;
    const user=await User.findOne({token})
    if(!user){
      return res.status(400).json({message:"user not found "})
    }
    const connections=await ConnectionRequest.find({userId:user._id})
    .populate('connectionId','name username email profilePicture')
    return res.json({connections})
}

export const whatAreMyConnections=async(req,res)=>{
  const {token}=req.body;
    const user=await User.findOne({token})
    if(!user){
      return res.status(404).json({message:"user not found"})
    }
    const connections=await ConnectionRequest.find({connectionId:user._id})
    .populate('userId','naem username email profilePicture')
     return res.json(connections)
}

export const acceptConnectionRequest=async(req,res)=>{
  const {token,requestId,action_type}=req.body;
      const user=await User.findOne({token})
      if(!user){
        return res.status(404).json({message:"User not found"})
      }
      const connection=await ConnectionRequest.findOne({_id:requestId})
      if(!connection){
        return res.status(404).json({message:"connection not found"})
      }
      if(action_type === "accept"){
        connection.status_accepted=true;
      }else{
        connection.status_accepted=false;
      }
      await connection.save()
      return res.json({message:"Request Updated"})
}



export const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        message: "Google credential is required"
      });
    }

    // Verify Google's ID token
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();

    const {
      sub,
      email,
      email_verified,
      name,
      picture,
      hd
    } = payload;

    if (!sub || !email || !email_verified) {
      return res.status(401).json({
        message: "Invalid Google account"
      });
    }

    // Find existing Google account
    let user = await User.findOne({
      googleId: sub
    });

    // Check whether email already exists
    if (!user) {
      const existingUser = await User.findOne({ email });

      if (existingUser) {
        // Avoid silently linking an unrelated account.
        const googleControlsEmail =
          email.endsWith("@gmail.com") || Boolean(hd);

        if (!googleControlsEmail) {
          return res.status(409).json({
            message:
              "Please log in with your existing account before linking Google."
          });
        }

        if (
          existingUser.googleId &&
          existingUser.googleId !== sub
        ) {
          return res.status(409).json({
            message: "This email is linked to another Google account"
          });
        }

        user = existingUser;
        user.googleId = sub;
      } else {
        // Generate a unique username
        const baseUsername = email
          .split("@")[0]
          .replace(/[^a-zA-Z0-9_]/g, "");

        let username;

        do {
          username =
            `${baseUsername}_${crypto.randomBytes(3).toString("hex")}`;
        } while (await User.findOne({ username }));

        // Generate random password for existing schema requirement
        const randomPassword =
          crypto.randomBytes(32).toString("hex");

        const hashedPassword = await bcrypt.hash(
          randomPassword,
          10
        );

        // Create new user
        user = new User({
          name: name || "Google User",
          email,
          username,
          password: hashedPassword,
          googleId: sub,
          profilePicture: picture
        });

        await user.save();

        // Create profile for new user
        const profile = new Profile({
          userId: user._id
        });

        await profile.save();
      }
    }

    // Generate your application's login token
    const token = crypto.randomBytes(32).toString("hex");

    user.token = token;
    await user.save();

    // Never send password or token field inside user object
    const safeUser = user.toObject();

    delete safeUser.password;
    delete safeUser.token;

    return res.status(200).json({
      message: "Google login successful",
      token,
      user: safeUser
    });

  } catch (error) {
    console.error("Google login error:", error);

    return res.status(401).json({
      message: "Google authentication failed"
    });
  }
};