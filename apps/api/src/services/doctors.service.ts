
import { ApiError } from "../utils/ApiError.js";
import { prisma } from "../lib/prisma.js";
import type { Prisma } from "../generated/prisma/client.js";
import type { DoctorQuery } from "../schemas/doctor.schema.js";

export async function getDoctors(query: DoctorQuery) {
  const { search, specialty, page, limit } = query;

  const skip = (page - 1) * limit;

  const where: Prisma.DoctorWhereInput = {
    isActive: true,
  };

  if (specialty) {
    where.specialty = {
      equals: specialty,
      mode: "insensitive",
    };
  }

  if (search) {
    where.OR = [
      {
        firstName: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        lastName: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        specialty: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

  const [doctors, total] = await Promise.all([
    prisma.doctor.findMany({
      where,
      skip,
      take: limit,
      orderBy: [
        { lastName: "asc" },
        { firstName: "asc" },
        { id: "asc" },
      ],
      select: {
        id: true,
        firstName: true,
        lastName: true,
        specialty: true,
        yearsExperience: true,
        consultationFee: true,
      },
    }),

    prisma.doctor.count({
      where,
    }),
  ]);

  return {
    doctors,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
    },
  };
}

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
