import express from "express";
import { getAlHerois, createHeroi } from "../controllers/heroisController.js";

const router = express.Router();

router.get("/", getAlHerois);
router.post("/", createHeroi);

export default router;