import { prisma } from "../lib/prisma.js";
import { ApiError } from "../utils/ApiError.js";

export async function getDoctorById(doctorId: string) {
  const doctor = await prisma.doctor.findUnique({
    where: {
      id: doctorId,
    },
  });

  if (!doctor || !doctor.isActive) {
    throw new ApiError(404, "Doctor not found");
  }

  return doctor;
}