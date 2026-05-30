import "reflect-metadata"
import { AppDataSource } from "../database/data-source"
import { User } from "../entities/User"

async function seed() {

  await AppDataSource.initialize()

  const repository =
    AppDataSource.getRepository(User)

  const users = [
    {
      nome: "João Silva",
      email: "joao@email.com",
      senha: "123456",
      idade: 25
    },
    {
      nome: "Maria Souza",
      email: "maria@email.com",
      senha: "123456",
      idade: 30
    },
    {
      nome: "Pedro Santos",
      email: "pedro@email.com",
      senha: "123456",
      idade: 22
    }
  ]

  for (const userData of users) {

    const exists =
      await repository.findOne({
        where: { email: userData.email }
      })

    if (!exists) {

      const user =
        repository.create(userData)

      await repository.save(user)
    }
  }

  console.log("Seed executada com sucesso!")

  process.exit()
}

seed()