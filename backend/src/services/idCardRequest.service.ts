import prisma from "../config/prisma.js";

interface createIdCardRequestInput {
    patientName: string;
    patientId: string;
    phoneNumber: string;
    address: string;
    wardNo: string;
    medicalOfficer: string;
    userId: string;
}

class IdCardRequestService {
    async createRequest(data: createIdCardRequestInput) {
        return prisma.idCardRequest.create({
            data: {
                patientName: data.patientName,
                patientId: data.patientId,
                phoneNumber: data.phoneNumber,
                address: data.address,
                wardNo: data.wardNo,
                medicalOfficer: data.medicalOfficer,
                userId: data.userId,
            },
        });
    }

   async getRequestsByUser(userId: string) {
    return prisma.idCardRequest.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  }

  async getAllRequests(status?: "PENDING" | "APPROVED" | "REJECTED") {

    const whereClause = status ? { status } : {};

    return prisma.idCardRequest.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async updateStatus(
    requestId: string,
    status: "APPROVED" | "REJECTED"
  ) {
    return prisma.idCardRequest.update({
      where: { id: requestId },
      data: { status },
    });
  }
}

export default new IdCardRequestService();