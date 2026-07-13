import { z } from "zod"

export const registerAuthSchema = z
    .object({
        name: z.string().min(2, "Nome obrigatório"),
        email: z.string().email("E-mail inválido"),
        password: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres")
    })
    .strict();

export const loginAuthSchema = z
    .object({
        email: z.string().email("E-mail inválido"),
        password: z.string().min(6, "Senha obrigatória")
    })
    .strict();