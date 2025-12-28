import express from "express";
import taskRoutes from "./routes/taskRoutes.js";
import { dbConnect } from "./config/db.js";

const app = express();

app.use(express.json());

app.use("/api/tasks", taskRoutes);

//conexion servidor y DB
const PORT = process.env.PORT;

await dbConnect();
app.listen(PORT, () => console.log("🚀Servidor online, port: " + PORT));
// mongoose
//   .connect(MONGO_URI)
//   .then(() => {
//     console.log("✅Base de datos conectada");
//     app.listen(PORT, () => console.log("🚀Servidor online, port: " + PORT));
//   })
//   .catch((err) => {
//     console.error("❌Error de conexión", err);
//   });
