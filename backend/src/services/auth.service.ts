import prisma from "../config/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;

class AuthService {
    async login(email: string, password: string) {
        const user = await prisma.user.findUnique({ where: { email } });
        //console.log("USER FOUND:", user?.email);
        if (!user) {
            throw new Error("Username not found");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        //console.log("PASSWORD MATCH:", isPasswordValid);
        if (!isPasswordValid) {
            throw new Error("Invalid password");
        }

        const token = jwt.sign(
            {id: user.id, role: user.role},
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        };
    }
}

export default new AuthService();