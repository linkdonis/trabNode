import { z } from "zod"

export const createUserSchema = z.object({
  nome: z
    .string()
    .min(3, "Nome deve possuir no mínimo 3 caracteres"),

  email: z
    .string()
    .email("E-mail inválido"),

  senha: z
    .string()
    .min(6, "Senha deve possuir no mínimo 6 caracteres"),

  idade: z
    .number()
    .positive("Idade deve ser positiva")
})

export const updateUserSchema =
  createUserSchema.partial()