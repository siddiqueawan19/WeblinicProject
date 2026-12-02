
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


const fixtures = [
  {
    id: "test-doctor-001",
    firstName: "Amina",
    lastName: "WeblinicTest",
    specialty: "Cardiology",
    yearsExperience: 12,
    consultationFee: 3000,
    isActive: true,
  },
  {
    id: "test-doctor-002",
    firstName: "Bilal",
    lastName: "WeblinicTest",
    specialty: "Dermatology",
    yearsExperience: 5,
    consultationFee: 1500,
    isActive: true,
  },
  {
    id: "test-doctor-003",
    firstName: "Zain",
    lastName: "WeblinicTest",
    specialty: "Cardiology",
    yearsExperience: 7,
    consultationFee: 2500,
    isActive: false,
  },
];

for (const { id, ...profile } of fixtures) {
  await prisma.doctor.upsert({
    where: { id },
    update: profile,
    create: {
      id,
      ...profile,
    },
  });
}

console.log("Doctor test fixtures seeded successfully");

}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
