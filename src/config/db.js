import mongoose from "mongoose";
const MONGO_URI = process.env.MONGO_URI;

const dbConnect = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅Base de datos conectada");
  } catch (err) {
    console.error("❌Error de conexión", err);
  }
};

export { dbConnect };
