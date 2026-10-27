import type { RequestHandler } from "express";
import z, { object } from "zod";
import { ApiError } from "../utils/ApiError.js";


type RequestPart = "body" | "query" | "params" 

type validationSchemas = Partial<
   Record<RequestPart , z.ZodType>
>

export const validateRequest = (
    schemas : validationSchemas
): RequestHandler =>{
    return (req,res,next)=>{
        for (const[part,schema] of Object.entries(schemas) as 
        [
            RequestPart,
            z.ZodType
        ][]){
            const result = schema.safeParse(req[part]);

            if (!result.success) {
                
                const details = result.error.issues
                .map((issue)=>{
                    const feild = issue.path.join(".") || part ;
                    return `${feild} : ${issue}`;
                })

                .join(";");

                return next(
                    new ApiError(400,`Invalid Request ${part} : ${details}`)
                )
            }

            res.locals.validated ??= {};
            res.locals.validated[part] = result.data;
        }

        next();
    }

    
}