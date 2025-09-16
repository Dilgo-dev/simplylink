import express from "express";
import cors from "cors";
import "dotenv/config";
import prisma from "./database/db.js";

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
}));
app.use(express.json());

prisma.User.findMany().then(console.log);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port http://localhost:${process.env.PORT}`);
});