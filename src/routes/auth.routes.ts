import { Router } from "express"
import { registerAuth, loginAuth } from "../controllers/auth.controller.js"

const authRoutes = Router();

authRoutes.post("/register", registerAuth);

authRoutes.post("/login", loginAuth);

export { authRoutes };