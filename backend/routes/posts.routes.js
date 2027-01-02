import {Router} from "express";
import {activeCheck, commentPost, createPost, delete_comment_of_user, deletePost, get_comments_by_post, getAllPosts,incrementPostLike} from "../controlers/posts.controller.js"
import multer from 'multer'
import {Wrapasync} from '../utils/Wrapasync.js'
const router=Router();

const storage=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,'uploads/')
  },
  filename:(req,file,cb)=>{
    cb(null,file.originalname)
  }
})

const upload=multer({storage:storage})

router.route("/").get(activeCheck)

router.route("/post").post(upload.single('media'),Wrapasync(createPost))
router.route('/posts').get(Wrapasync(getAllPosts))
router.route('/delete_post').delete(Wrapasync(deletePost))
router.route("/comment").post(Wrapasync(commentPost));

router.route("/get_comments_by_post").post(
  Wrapasync(get_comments_by_post)
);

router.route("/delete_comment_of_user").delete(
  Wrapasync(delete_comment_of_user)
);
router.route('/increment_likes').post(Wrapasync(incrementPostLike))

export default router;