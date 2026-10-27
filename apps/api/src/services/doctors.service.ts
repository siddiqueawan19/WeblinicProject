import { ApiError } from "../utils/ApiError.js";

const demoDoctors = {
  doctor_123: {
    id: "doctor_123",
    name: "Dr. Ahmed",
    specialty: "Cardiology",
  },
};

export async function getDoctorById(doctorId: string) {
  const doctor =
    demoDoctors[doctorId as keyof typeof demoDoctors];

  if (!doctor) {
    throw new ApiError(404, "Doctor not found");
  }

  return doctor;
}