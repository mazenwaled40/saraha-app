import { Router } from "express";
import { validation } from './validation.middleware.js'; 
import * as userService from "./userservice.js";
import { authMiddleware } from "./authmodule/utils/token/middlewares/auth.middleware.js";
import { signUpSchema, loginSchema } from "./user.validation.js"; 

const router = Router();

router.post("/signup", validation(signUpSchema), userService.signup);
router.post("/login", validation(loginSchema), userService.login);
router.get("/profile", authMiddleware, userService.profile);
router.get("/:username", userService.getPublicProfile);
router.post("/signup/google", userService.sociallogin);

export default router;