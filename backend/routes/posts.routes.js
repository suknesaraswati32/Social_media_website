import {Router} from "express";
import {activeCheck} from "../controlers/posts.controller.js"
const router=Router();

router.route("/").get(activeCheck)

export default router;