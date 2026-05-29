import { Router } from "express"
import { UserController } from "../controllers/UserController"

const router = Router()

router.post("/", UserController.create)

router.get("/", UserController.findAll)

router.get("/:id", UserController.findById)

router.patch("/:id", UserController.update)

router.delete("/:id", UserController.delete)

export default router