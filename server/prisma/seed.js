"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    const adminPassword = await bcrypt_1.default.hash("admin123", 10);
    const testPassword = await bcrypt_1.default.hash("test123", 10);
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
