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

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    const taskUpdate = await Task.findByIdAndUpdate(
      id,
      { title, description, completed },
      { new: true }
    );

    res.status(200).json({
      message: "Tarea actualizada",
      taskUpdate,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al crear la tarea",
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await Task.findByIdAndRemove(id);
    // await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "Tarea eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al eliminar la tarea",
    });
  }
};

export { getTask, createTask, deleteTask, updateTask };
