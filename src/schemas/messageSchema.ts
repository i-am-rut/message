import {z} from "zod"

export const messageSchema = z.object({
    content: z.string()
        .min(2, 'Message must be atleast 2 characters')
        .max(2000, "Message must be no more than 2000 characters")
})