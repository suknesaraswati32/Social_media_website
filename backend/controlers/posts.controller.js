import User from "../models/user.model.js"
import bcrypt from 'bcrypt'
import Profile from "../models/profile.model.js"
import Post from "../models/posts.model.js"
export const activeCheck=async(req,res)=>{
  return res.status(200).json({message:"Running"})

}

export const createPost = async (req, res) => {
  const { token, body } = req.body;

  const user = await User.findOne({ token });

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  const post = new Post({
    userId: user._id,
    body: body || "",
    media: req.file ? req.file.filename : "",
    fileType: req.file
      ? req.file.mimetype.split("/")[1]
      : ""
  });

  await post.save();

  return res.status(201).json({
    message: "Post created successfully",
    post
  });
};



export const getAllPosts = async (req, res) => {
  const posts = await Post.find()
    .populate("userId", "name username email profilePicture")
    .lean();

  return res.status(200).json({ posts });
};



export const deletePost= async(req,res)=>{
  const {token,post_id}=req.body;
    const user= await User.findOne({token:token}).select("_id")
     if(!user){
      res.status(404).json({message:"user not found"})
     }
     const post= await Post.findOne({_id:post_id})
     if(!post){
      return res.status(404).json({message:"Post not found"})
     }

     if(post.userId.toString()!== user._id.toString()){
             return res.status(401).json({message:"unauthorized"})
     }
     await Post.deletePost({_id:post_id})

     return res.json({message:"Post Deleted"})

}


export const commentPost = async(req,res)=>{
const {token,post_id,commentBody}=req.body
  const user=await User.findOne({token:token}).select("_id");
  if(!user){
   return res.status(404).json({message:"User not found"})
  }

  const post=await Post.findOne({_id:post_id})
  if(!post){
    return res.status(404).json({message:"Post not found"})
  }

  const comment=new Comment(
    {
      userId:user._id,
      postId:post_id,
      comment:commentBody
    }
  )
  await comment.save()

  return res.status(200).json({message:"comment Added"})
}

export const get_comments_by_post=async(req,res)=>{
  const {post_id}=req.body;
    const post =await Post.findOne({_id:post_id})

    if(!post){
      return res.status(404).json({message: "Post not found"})
    }
    return res.json({comments:post.comments})

}

export const delete_comment_of_user= async(req,res)=>{
  const {token,comment_id}=req.body;
    const user=user.findOne({token:token}).select("_id")
    if(!user){
      return res.status(404).json({mesage:"User not found"})
    }
    const comment=await Comment.findOne({"_id":comment_id})
    
    if(!comment){
      return res.status(404).json({message:"Comment not found"})
    }
    if(comment.userId.toString()!==user._id.toString()){
      return res.status(401).json({message:"unauthorized"})
    }
    await Comment.findOne({'_id':comment_id})
    return res.json({message:"comment deleted"})
}


export const increment_likes= async(req,res)=>{
  const {post_id}=req.body;
    const post=await Post.findOne({_id:post_id})
    if(!post){
      return res.status(404).json({message:"Post not found"})
    }
    post.likes=post.likes+1;
    await post.save()
    return res.json({message:"Likes Incremented"})
}