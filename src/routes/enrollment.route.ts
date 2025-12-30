import express from "express";
import { createEnrollment } from "../controller/enrollment.controller";
import { authMiddleware } from "../middlewares/auth";

const router = express.Router();

router.post("/enroll", authMiddleware, createEnrollment);

export default router;
