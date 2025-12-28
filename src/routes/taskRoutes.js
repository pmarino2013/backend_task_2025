import { Router } from "express";
import { check } from "express-validator";
import { validarDatos } from "../middleware/validator.js";
import { validarTareaPorId } from "../helpers/customCheck.js";
import {
  createTask,
  deleteTask,
  getTask,
  updateTask,
} from "../controllers/taskControllers.js";

const router = Router();

router.get("/", getTask);
router.post(
  "/",
  [check("title", "El campo no puede estar vacio").notEmpty(), validarDatos],
  createTask
);
router.put(
  "/:id",
  [
    check("id", "No es un id válido").isMongoId(),
    check("id").custom(validarTareaPorId),

    validarDatos,
  ],
  updateTask
);
router.delete(
  "/:id",
  [
    check("id", "No es un id válido").isMongoId(),
    check("id").custom(validarTareaPorId),
    validarDatos,
  ],
  deleteTask
);

export default router;
