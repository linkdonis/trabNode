import { Request, Response } from "express"
import { AppDataSource } from "../database/data-source"
import { User } from "../entities/User"
import { AppError } from "../errors/AppError"
import {
  createUserSchema,
  updateUserSchema
} from "../schemas/user.schema"

const repository =
  AppDataSource.getRepository(User)

export class UserController {

  static async create(
    req: Request,
    res: Response
  ) {

    const data =
      createUserSchema.parse(req.body)

    const emailExists =
      await repository.findOne({
        where: { email: data.email }
      })

    if (emailExists) {
      throw new AppError(
        "E-mail já cadastrado",
        409
      )
    }

    const user =
      repository.create(data)

    await repository.save(user)

    return res.status(201).json({
      success: true,
      data: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        idade: user.idade,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    })
  }

  static async findAll(
    req: Request,
    res: Response
  ) {

    const users =
      await repository.find()

    const result = users.map(user => ({
      id: user.id,
      nome: user.nome,
      email: user.email,
      idade: user.idade,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    }))

    return res.json({
      success: true,
      data: result
    })
  }

  static async findById(
    req: Request,
    res: Response
  ) {

    const id =
      Number(req.params.id)

    const user =
      await repository.findOne({
        where: { id }
      })

    if (!user) {
      throw new AppError(
        "Usuário não encontrado",
        404
      )
    }

    return res.json({
      success: true,
      data: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        idade: user.idade,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    })
  }

  static async update(
    req: Request,
    res: Response
  ) {

    const id =
      Number(req.params.id)

    const user =
      await repository.findOne({
        where: { id }
      })

    if (!user) {
      throw new AppError(
        "Usuário não encontrado",
        404
      )
    }

    const data =
      updateUserSchema.parse(req.body)

    if (data.email) {

      const emailExists =
        await repository.findOne({
          where: { email: data.email }
        })

      if (
        emailExists &&
        emailExists.id !== user.id
      ) {
        throw new AppError(
          "E-mail já cadastrado",
          409
        )
      }
    }

    repository.merge(user, data)

    await repository.save(user)

    return res.json({
      success: true,
      data: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        idade: user.idade,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    })
  }

  static async delete(
    req: Request,
    res: Response
  ) {

    const id =
      Number(req.params.id)

    const user =
      await repository.findOne({
        where: { id }
      })

    if (!user) {
      throw new AppError(
        "Usuário não encontrado",
        404
      )
    }

    await repository.remove(user)

    return res.status(200).json({
      success: true,
      message: "Usuário removido com sucesso"
    })
  }
}