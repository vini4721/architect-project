import { Router } from "express";
import {registerUser, loginUser, test} from "../controllers/user.controllers.js";

const router = Router();

// router.route('/register').post(registerUser); // we use router.route when we want to do multiple things on the same path
// router.route('/login').post(loginUser)
router.route('/test').get(test)

export default router