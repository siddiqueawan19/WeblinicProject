import type {Request,Response} from "express"
import { getDoctorById, getDoctors } from "../services/doctors.service.js"
import { sendApiResponse } from "../utils/sendApiResponse.js"
import type { DoctorQuery } from "../schemas/doctor.schema.js"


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

   export const getDoctorsController = async (
    _req:Request,
    res:Response
   )=>{

    const query = res.locals.validated.query as DoctorQuery
    
    const result = await getDoctors(query);

    return sendApiResponse(
        res,
        200,
        "Doctors retrieved successfully",
        result
    );

   }