import { Request, Response } from "express";
import Producto from "../models/producto.model";

// Obtener todos los productos
export const obtenerProductos = async (req: Request, res: Response) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
};

// Agregar un nuevo producto
export const crearProducto = async (req: Request, res: Response) => {
  try {
    const nuevoProducto = new Producto(req.body);
    await nuevoProducto.save();
    res.status(201).json({ message: "Producto creado exitosamente" });
  } catch (error) {
    res.status(400).json({ error: "Error al crear producto" });
  }
};
