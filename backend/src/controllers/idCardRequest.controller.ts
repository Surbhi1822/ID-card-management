import { Request, Response } from "express";
import idCardRequestService from "../services/idCardRequest.service.js";
import { AuthenticatedRequest } from "../types/types.js";
import printService from "../services/print.service.js";

class IdCardRequestController {
  async createRequest(req: AuthenticatedRequest, res: Response) {
    try {
        const {
        patientName,
        patientId,
        phoneNumber,
        address,
        wardNo,
        medicalOfficer,
        } = req.body;

        const userId = req.user!.id;

        if (!userId || typeof userId !== "string") {
        return res.status(400).json({
            success: false,
            message: "userId is required (temporary until auth is added)",
        });
        }

        const request = await idCardRequestService.createRequest({
        patientName,
        patientId,
        phoneNumber,
        address,
        wardNo,
        medicalOfficer,
        userId,
        });

        return res.status(201).json({
        success: true,
        data: request,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
        success: false,
        message: "Failed to create ID card request",
        });
    }
  }


  async getMyRequests(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user!.id;

      if (!userId || typeof userId !== "string") {
        return res.status(400).json({
            success: false,
            message: "userId is required",
        });
      }

      const requests = await idCardRequestService.getRequestsByUser(userId);

      return res.status(200).json({
        success: true,
        data: requests,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch requests",
      });
    }
  }

  async getAllRequests(req: AuthenticatedRequest, res: Response) {
    try {
      const status = req.query.status as
        | "PENDING"
        | "APPROVED"
        | "REJECTED"
        | undefined;

      const requests = await idCardRequestService.getAllRequests(status);

      return res.status(200).json({
        success: true,
        data: requests,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch all requests",
      });
    }
  }

  async updateStatus(req: AuthenticatedRequest, res: Response) {
    try {
        const id = req.params.id;
        const { status } = req.body as {
        status: "APPROVED" | "REJECTED";
        };

        if (!id || typeof id !== "string") {
        return res.status(400).json({
            success: false,
            message: "Request id is required",
        });
        }

        if (!status || !["APPROVED", "REJECTED"].includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid status value",
        });
        }

        const updated = await idCardRequestService.updateStatus(id, status);

        return res.status(200).json({
        success: true,
        data: updated,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
        success: false,
        message: "Failed to update status",
        });
    }
  }

  async printIdCard(req: AuthenticatedRequest, res: Response) {
    try {
      const requestId = req.params.id;

      if (!requestId) {
        return res.status(400).json({
          success: false,
          message: "Request ID is required",
        });
      }

      const userId = req.user!.id;
      const zpl = await printService.print(requestId, userId);
      return res.status(200).json({
        success: true,
        data: {
          zpl,
        },
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to print ID card",
      });
    }
  }
}

export default new IdCardRequestController();
