
import { prisma } from "../src/lib/prisma.js";

async function main() {
  const doctor = await prisma.doctor.upsert({
    where: {
      id: "demo-doctor-001",
    },
    update: {},
    create: {
      id: "demo-doctor-001",
      firstName: "Ahmed",
      lastName: "Khan",
      specialty: "Cardiology",
      bio: "Sample doctor profile for development.",
      yearsExperience: 8,
      consultationFee: 2000,
      isActive: true,
    },
  });

  console.log("Doctor seeded successfully:", doctor);
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
