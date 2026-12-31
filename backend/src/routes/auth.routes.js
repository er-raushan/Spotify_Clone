import express from 'express'
import authController from '../controllers/auth.controller.js'
import pageNotFound from '../controllers/pageNotFound.js';

const router=express.Router();


router.post("/register",authController.register);
router.post("/login",authController.loginUser);
router.post("/logout",authController.logoutUser);

// Catch all undefined routes and HTTP methods
// router.use(pageNotFound);


export default router;

