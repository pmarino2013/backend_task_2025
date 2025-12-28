import { Router } from "express";
import { check } from "express-validator";
import { validarDatos } from "../middleware/validator.js";
import {
  createTask,
  deleteTask,
  getTask,
} from "../controllers/taskControllers.js";

const router = Router();

router.get("/", getTask);
router.post(
  "/",
  [check("title", "El campo no puede estar vacio").notEmpty(), validarDatos],
  createTask
);
router.delete(
  "/:id",
  [check("id", "No es un id válido").isMongoId(), validarDatos],
  deleteTask
);

export default router;
