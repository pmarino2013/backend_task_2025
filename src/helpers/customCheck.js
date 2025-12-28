import Task from "../models/task.js";

const validarTareaPorId = async (value) => {
  const taskById = await Task.findById(value);

  if (!taskById) {
    throw new Error("La tarea no existe");
  }
};

export { validarTareaPorId };
