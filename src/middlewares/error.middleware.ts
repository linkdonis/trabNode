import { Request, Response, NextFunction } from "express"
import { ZodError } from "zod"
import { AppError } from "../errors/AppError"

export function errorMiddleware(
  error: Error,
  request: Request,
  response: Response,
  next: NextFunction
) {

  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      success: false,
      message: error.message
    })
  }

  if (error instanceof ZodError) {
    return response.status(400).json({
      success: false,
      message: "Erro de validação",
      errors: error.issues.map(issue => ({
        campo: issue.path.join("."),
        mensagem: issue.message
      }))
    })
  }

  console.error(error)

  return response.status(500).json({
    success: false,
    message: "Erro interno do servidor"
  })
}