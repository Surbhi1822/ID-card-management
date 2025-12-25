import prisma from "../config/prisma.js";
import net from "net";

class PrintService {
  async generateZPL(requestId: string, userId: string) {
    const request = await prisma.idCardRequest.findUnique({
      where: { id: requestId },
    });

    if (!request) {
      throw new Error("Request not found");
    }

    if (request.userId !== userId) {
      throw new Error("You are not allowed to print this ID card");
    }

    if (request.status !== "APPROVED") {
      throw new Error("Only approved requests can be printed");
    }

    const zpl = `
^XA
^PW400
^LL250
^FO20,30^A0N,30,30^FDName: ${request.patientName}^FS
^FO20,70^A0N,25,25^FDID: ${request.patientId}^FS
^FO20,105^A0N,25,25^FDPhone: ${request.phoneNumber}^FS
^FO20,140^A0N,25,25^FDWard: ${request.wardNo}^FS
^FO20,175^A0N,25,25^FDDoctor: ${request.medicalOfficer}^FS
^XZ
    `.trim();

    return zpl;
  }

  async sendToPrinter(zpl: string) {
    const PRINTER_IP = process.env.PRINTER_IP;
    const PRINTER_PORT = Number(process.env.PRINTER_PORT || 9100);

    if (!PRINTER_IP) {
      throw new Error("Printer IP not configured");
    }

    return new Promise<void>((resolve, reject) => {
      const client = new net.Socket();

      client.connect(PRINTER_PORT, PRINTER_IP, () => {
        client.write(zpl);
        client.end();
      });

      client.on("error", (err) => {
        reject(new Error("Failed to connect to printer"));
      });

      client.on("close", () => {
        resolve();
      });
    });
  }

  async print(requestId: string, userId: string) {
    const zpl = await this.generateZPL(requestId, userId);
    // await this.sendToPrinter(zpl); // Uncomment this line to actually send to printer
    return zpl;
  }
}

export default new PrintService();
