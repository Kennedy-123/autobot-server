import express from "express";
import { registerUser } from "../controller/register.controller";
import {loginUser} from "../controller/login.controller"

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;