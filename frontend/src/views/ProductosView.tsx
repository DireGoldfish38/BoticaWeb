import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import api from "../config/axios";

interface Producto {
  _id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen?: string;
}

export default function ProductosView() {
  const [productos, setProductos] = useState<Producto[]>([]);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const { data } = await api.get("/productos");
        setProductos(data);
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      }
    };
    obtenerProductos();
  }, []);

  return (
    <>
      <Header />
      <main className="bg-gradient-to-r from-cyan-100 via-white to-cyan-100 min-h-screen py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          className="text-5xl font-extrabold text-center text-cyan-600 mt-10 mb-10"
          >
            Nuestros Productos 💊
          </motion.h1>

          {productos.length === 0 ? (
            <p className="text-center text-gray-600 text-lg">
              No hay productos disponibles.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {productos.map((p) => (
                <motion.div
                  key={p._id}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
                >
                  <img
                    src={p.imagen || "/vite.svg"}
                    alt={p.nombre}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5 text-center">
                    <h2 className="text-xl font-bold text-gray-800">
                      {p.nombre}
                    </h2>
                    <p className="text-gray-600 text-sm mt-1">{p.descripcion}</p>
                    <p className="text-cyan-600 font-semibold mt-2">
                      S/ {p.precio.toFixed(2)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
