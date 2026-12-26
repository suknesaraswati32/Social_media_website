import {Router} from "express";
import {register,login,uploadProfilePicture,updateUserProfile,getUserAndProfile,updateProfileData, getALLUserProfile, downloadProfile, getMyConnectionsRequests, acceptConnectionRequest,sendConnectionRequest,whatAreMyConnections} from "../controlers/user.controller.js"
import multer from "multer"
import {Wrapasync} from '../utils/Wrapasync.js'
import { validateUser,validateLogin } from "../middleware/middleware.js";
import { googleLogin } from "../controlers/user.controller.js";
const router=Router();

const storage=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,"uploads/")
  },
  filename:(req,file,cb)=>{
    cb(null,file.originalname)
  }
})

const upload=multer({storage:storage})

router.route("/update_profile_picture")
.post(upload.single("profile_picture"),Wrapasync(uploadProfilePicture))
router.route("/register").post(validateUser,Wrapasync(register))
router.route("/login").post(validateLogin,Wrapasync(login))
router.route("/user_update").post(Wrapasync(updateUserProfile))
router.route("/get_user_and_profile").get(Wrapasync(getUserAndProfile))
router.route("/update_profile_data").post(Wrapasync(updateProfileData))
router.route("/user/get_all_users").get(Wrapasync(getALLUserProfile))
router.route("/user/download_resume").get(Wrapasync(downloadProfile))
router.route('/user/send_connection_request').post(Wrapasync(sendConnectionRequest));
router.route('/user/getConnectionRequest').get(Wrapasync(getMyConnectionsRequests))
router.route('/user/user_connection_request').get(Wrapasync(whatAreMyConnections))
router.route('/user/accept_connection_request').post(Wrapasync(acceptConnectionRequest))
router.post("/google-login",Wrapasync(googleLogin));
export default router;
