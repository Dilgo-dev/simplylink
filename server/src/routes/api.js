import { application, Router } from "express";
import authRouter from "./auth.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "Hello World" });
});

router.use("/auth", authRouter);

export default router;