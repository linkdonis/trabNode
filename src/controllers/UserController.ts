import { Request, Response } from "express"
import { AppDataSource } from "../database/data-source"
import { User } from "../entities/User"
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

    try {

      const data =
        createUserSchema.parse(req.body)

      const emailExists =
        await repository.findOne({
          where: { email: data.email }
        })

      if (emailExists) {
        return res.status(400).json({
          message: "E-mail já cadastrado"
        })
      }

      const user =
        repository.create(data)

      await repository.save(user)

      return res.status(201).json(user)

    } catch (error: any) {

      return res.status(400).json({
        error: error.message
      })
    }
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

    return res.json(result)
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
      return res.status(404).json({
        message: "Usuário não encontrado"
      })
    }

    return res.json(user)
  }

  static async update(
    req: Request,
    res: Response
  ) {

    try {

      const id =
        Number(req.params.id)

      const user =
        await repository.findOne({
          where: { id }
        })

      if (!user) {
        return res.status(404).json({
          message: "Usuário não encontrado"
        })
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
          return res.status(400).json({
            message: "E-mail já cadastrado"
          })
        }
      }

      repository.merge(user, data)

      await repository.save(user)

      return res.json(user)

    } catch (error: any) {

      return res.status(400).json({
        error: error.message
      })
    }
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
      return res.status(404).json({
        message: "Usuário não encontrado"
      })
    }

    await repository.remove(user)

    return res.json({
      message: "Usuário removido com sucesso"
    })
  }
}