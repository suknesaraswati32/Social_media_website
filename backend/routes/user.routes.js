import {Router} from "express";
import {register} from "../controlers/user.controller.js"
const router=Router();

router.route("/register").post(register)

export default router;