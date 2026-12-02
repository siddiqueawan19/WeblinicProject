
import { Router } from "express";

import { validateRequest } from "../middlewares/validateRequest.js";

import {
  doctorParamsSchema,
  doctorQuerySchema,
} from "../schemas/doctor.schema.js";

import {
  getDoctorsController,
  getDoctorByIdController,
} from "../controllers/doctors.controller.js";

const router = Router();

router.get(
  "/",
  validateRequest({ query: doctorQuerySchema }),
  getDoctorsController,
);

router.get(
  "/:doctorId",
  validateRequest({ params: doctorParamsSchema }),
  getDoctorByIdController,
);

export default router;
