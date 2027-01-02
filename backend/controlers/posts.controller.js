import User from "../models/user.model.js"
import PostLike from "../models/PostLike.model.js";
import bcrypt from 'bcrypt'
import Profile from "../models/profile.model.js"
import Post from "../models/posts.model.js"
import Comment from "../models/comments.model.js";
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
     await Post.deleteOne({_id:post_id})

     return res.json({message:"Post Deleted"})

}


export const commentPost = async (req, res) => {
    const { token, post_id, commentBody } = req.body;

    if (!commentBody?.trim()) {
      return res.status(400).json({
        message: "Comment cannot be empty"
      });
    }

    const user = await User.findOne({ token }).select("_id");

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    const post = await Post.findById(post_id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    const comment = await Comment.create({
      userId: user._id,
      postId: post_id,
      body: commentBody.trim()
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate("userId", "name username profilePicture");

    return res.status(201).json({
      message: "Comment added successfully",
      comment: populatedComment
    });
};

export const get_comments_by_post = async (req, res) => {
    const { post_id } = req.body;

    const post = await Post.findById(post_id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    const comments = await Comment.find({ postId: post_id })
      .populate("userId", "name username profilePicture")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      comments
    });

 
};

export const delete_comment_of_user = async (req, res) => {
    const { token, comment_id } = req.body;

    const user = await User.findOne({ token }).select("_id");

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    const comment = await Comment.findById(comment_id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found"
      });
    }

    if (comment.userId.toString() !== user._id.toString()) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    await Comment.deleteOne({ _id: comment_id });

    return res.status(200).json({
      message: "Comment deleted successfully",
      comment_id
    });

  } 


export const incrementPostLike = async (req, res) => {
    const { post_id, token } = req.body
    const user = await User.findOne({ token });

    if (!user) {
      return res.status(401).json({
        message: "User not authenticated"
      });
    }
    const post = await Post.findById(post_id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }
    const alreadyLiked = await PostLike.findOne({
      postId: post_id,
      userId: user._id
    });

    if (alreadyLiked) {
      await PostLike.deleteOne({
        postId: post_id,
        userId: user._id
      });

      await Post.updateOne(
        { _id: post_id },
        { $inc: { likes: -1 } }
      );

     return res.status(200).json({
        post_id,
        message: "Post unliked successfully",
        liked: false,
        likes: Math.max(0, post.likes - 1)
      });
    }
    await PostLike.create({
      postId: post_id,
      userId: user._id
    });

    await Post.updateOne(
      { _id: post_id },
      { $inc: { likes: 1 } }
    );

  return res.status(200).json({
      post_id,
      message: "Post liked successfully",
      liked: true,
      likes: post.likes + 1
   });

  }