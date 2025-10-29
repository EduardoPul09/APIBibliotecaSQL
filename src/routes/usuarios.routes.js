import { Router } from "express";
import { getUsuarios } from "../controllers/usuarios.controller.js"
export const router = Router();

router.get('/', getUsuarios);