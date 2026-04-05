import express from "express";
import authRouter from  "../controller/auth.controller.js"
const router=express.Router();

router.post("/register",authRouter.registerUser)
router.post("/login",authRouter.loginUser)
router.post("/logout",authRouter.logoutUser)


export default router;

 
