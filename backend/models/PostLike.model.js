import mongoose from "mongoose";

const PostLikeSchema = new mongoose.Schema({
    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        required: true
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});


PostLikeSchema.index(
    { postId: 1, userId: 1 },
    { unique: true }
);

const PostLike = mongoose.model("PostLike", PostLikeSchema);

export default PostLike;