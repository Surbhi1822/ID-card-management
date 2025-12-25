import { Response } from "express";
import { AuthenticatedRequest } from "../types/types.js";
import userService from "../services/user.service.js";

class AdminController {

  async createEmployee(req: AuthenticatedRequest, res: Response) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: "Name, email, and password are required",
        });
      }

      const user = await userService.createEmployee({
        name,
        email,
        password,
      });

      return res.status(201).json({
        success: true,
        data: user,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to create employee",
      });
    }
  }
}

export default new AdminController();
