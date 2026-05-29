import "reflect-metadata"
import "dotenv/config"

import app from "./app"
import { AppDataSource } from "./database/data-source"

const PORT =
  process.env.PORT || 3000

AppDataSource.initialize()
  .then(() => {

    console.log("Banco conectado")

    app.listen(PORT, () => {
      console.log(
        `Servidor rodando na porta ${PORT}`
      )
    })

  })
  .catch(console.error)