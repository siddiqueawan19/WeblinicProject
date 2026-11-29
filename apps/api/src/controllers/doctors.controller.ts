import type {Request,Response} from "express"
import { getDoctorById } from "../services/doctors.service.js"
import { sendApiResponse } from "../utils/sendApiResponse.js"


   export const getDoctorByIdController = async (
    _req : Request,
    res : Response
   )=>{
    const {doctorId} = res.locals.validated.params as {
        doctorId : string,
    }

    const doctor = await  getDoctorById(doctorId)

    return sendApiResponse(
        res,
        200,
        "Doctor retrieved successfully",
        doctor,
    )
   }