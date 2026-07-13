import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { tasksRoutes } from "./routes/tasks.routes.js"
import { authRoutes } from "./routes/auth.routes.js"

dotenv.config()

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
    console.log("Servidor rodando em: " + PORT)
});

app.get("/health", (req,res) => {
    return res.json({
        status: "ok",
        timestamp: new Date().toISOString()
    })
});

app.use("/tarefas", tasksRoutes);

app.use("/auth", authRoutes);