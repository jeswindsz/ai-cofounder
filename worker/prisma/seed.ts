import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 10);
  const testPassword = await bcrypt.hash("test123", 10);

  await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@aicofounder.com",
      password: adminPassword,
      role: "admin",
      credits: 999,
    },
  });

  await prisma.user.create({
    data: {
      name: "Test User",
      email: "test@aicofounder.com",
      password: testPassword,
      role: "user",
      credits: 10,
    },
  });

  console.log("Database seeded");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });