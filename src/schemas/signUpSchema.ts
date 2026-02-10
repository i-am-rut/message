import {z} from 'zod'

export const UsernameSchema = z.string()
    .min(2, "Username should be atleast 2 characters.")
    .max(20, "Username should be no more than 20 characters.")
    .regex(/^[a-zA-Z0-9_]+$/, "Username must not contain special characters")


const signUpSchema = z.object({
    username: UsernameSchema,
    email: z.email({message: "Invalid email address"}),
    password: z.string()
        .min(8, {message: "Password must be atleast 8 characters"})
        .max(20, {error: "Password should be no more than 20 characters"}),
})

export default signUpSchema