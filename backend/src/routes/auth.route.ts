import { Router } from "express";
import { login, logout, me, signup } from "../controllers/auth.controller";
import auth from "../middlewares/auth.middleware";
import validate from "../middlewares/validate.middleware";
import { loginSchema, registerSchema } from "../schemas/auth.schema";

const authRouter = Router();

authRouter.post("/signup", validate(registerSchema), signup);
authRouter.post("/login", validate(loginSchema), login);
authRouter.post("/logout", logout);
authRouter.get("/me", auth, me);

export default authRouter;