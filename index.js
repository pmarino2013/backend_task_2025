// import { createServer } from "node:http";

// const hostName = "127.0.0.1";
// const port = 4500;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader("Content-Type", "text/plain");
//   res.end("Hello World");
// });

// server.listen(port, hostName, () =>
//   console.log("Server online: " + hostName + " port:" + port)
// );
import express from "express";
const app = express();
const port = 4005;
app.use(express.json()); //habilitar body parseado para json
app.use(express.static("public")); //habilitar carpeta public para subir nuestra web

app.get("/api/mensaje", (req, res) => {
  res.send("<h1>Hola mundo!!</h1>");
});

app.post("/api/contacto", (req, res) => {
  const { nombre, correo, mensaje } = req.body;
  res.json({
    nombre,
    correo,
    mensaje,
  });
});

app.put("/", (req, res) => {
  res.send("Actualización de información");
});

app.delete("/", (req, res) => {
  res.send("Dato borrado");
});

app.listen(port, () => console.log(`Server online, puerto: ${port}`));
