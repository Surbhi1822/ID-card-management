import { Request, Response } from "express";
import authService from "../services/auth.service.js";

class AuthController {
    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;

            if(!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "Email and password are required",
                });
            }

            const data = await authService.login(email, password);
            return res.status(200).json({
                success: true,
                data,
            });
        }catch (error) {
            return res.status(500).json({
                success: false,
                message: "Invalid email or password",
            });
        }
    }
}

export default new AuthController();