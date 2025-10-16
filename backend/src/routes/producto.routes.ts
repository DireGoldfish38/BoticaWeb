import express from "express";
import { obtenerProductos, crearProducto } from "../controllers/producto.controller";

const router = express.Router();

router.get("/", obtenerProductos);
router.post("/", crearProducto);

export default router;
