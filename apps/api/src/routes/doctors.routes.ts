import { Router } from "express";
import { validateRequest } from "../middlewares/validateRequest.js";
import { doctorParamsSchema, doctorQuerySchema } from "../schemas/doctor.schema.js";
import { getDoctorByIdController , getDoctorsController} from "../controllers/doctors.controller.js";





    const router = Router();

    router.get("/",validateRequest({query :doctorQuerySchema}),
    (_req,res)=>{
        const query = res.locals.validated.query;

        return res.status(200).json({
            success:true,
            message: "Doctor query validated successfully",
            data : query
        })
    }
)

    router.get("/:doctorId",validateRequest({params : doctorParamsSchema}), getDoctorByIdController, )
    router.get("/", validateRequest({query:doctorQuerySchema}),getDoctorsController,)


export default router