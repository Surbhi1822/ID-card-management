import bcrypt from "bcryptjs";
import prisma from "../src/config/prisma.js";

async function seedAdmin() {
  const adminEmail = "admin@system.com";
  const adminPassword = "admin123";

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log("✅ Admin already exists");
    return;
  }

  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  await prisma.user.create({
    data: {
      name: "System Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("✅ Admin user created");
}

seedAdmin()
  .catch((err) => {
    console.error("❌ Error seeding admin:", err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
