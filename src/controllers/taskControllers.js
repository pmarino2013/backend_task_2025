import Task from "../models/task.js";

const getTask = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json({ tasks });
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener las tareas",
    });
  }
};

const createTask = async (req, res) => {
  try {
    const newTask = new Task(req.body);
    await newTask.save();
    res.status(201).json({
      newTask,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al crear la tarea",
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "Tarea eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al eliminar la tarea",
    });
  }
};

export { getTask, createTask, deleteTask };
