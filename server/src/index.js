import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
}));
app.use(express.json());

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port http://localhost:${process.env.PORT}`);
});