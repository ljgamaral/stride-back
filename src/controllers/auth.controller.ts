import type { Request, Response } from "express"
import { registerUser, loginUser } from "../services/auth.service.js"
import { registerAuthSchema, loginAuthSchema } from "../schemas/auth.schema.js"

export async function registerAuth(req: Request, res: Response) {
    const parsedBody = registerAuthSchema.safeParse(req.body);

    if(!parsedBody.success) {
        return res.status(400).json({
            message: "Dados Inválidos",
            errors: {
                fields: parsedBody.error.flatten().fieldErrors,
                forms: parsedBody.error.flatten().formErrors
            }
        })
    }

    try {
        const user = await registerUser(parsedBody.data);

          return res.status(201).json(user)
    } catch (error) {
        if (error instanceof Error && error.message === "USER_ALREADY_EXISTS") {
          return res.status(409).json({
            message: "Este e-mail já está em uso",
          });
        }
        return res.status(500).json({
            message: "Erro interno do servidor",
        });
    }

  
}

export async function loginAuth(req: Request, res: Response) {
    const parsedBody = loginAuthSchema.safeParse(req.body);

    if (!parsedBody.success) {
      return res.status(400).json({
        message: "Dados Inválidos",
        errors: {
          fields: parsedBody.error.flatten().fieldErrors,
          forms: parsedBody.error.flatten().formErrors,
        },
      });
    }

    try {
        const user = await loginUser(parsedBody.data);

        return res.json(user)
    } catch (error) {
        if(error instanceof Error && error.message === "INVALID_CREDENTIALS") {
            return res.status(401).json({
                message: "Senha incorreta",
            });
        }
        if(error instanceof Error && error.message === "USER_NOT_FOUND") {
            return res.status(401).json({
                message: "Usuário não encontrado",
            });
        } 
        return res.status(500).json({
            message: "Erro interno do servidor",
        });
    }
}