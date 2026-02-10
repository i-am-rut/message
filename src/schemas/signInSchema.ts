import {z} from "zod" 

export const signUpSchema = z.object({
    identifier: z.string(),
    password: z.string()
        .min(8, {message: "Password must be atleast 8 characters"})
        .max(20, {error: "Password should be no more than 20 characters"}),
})