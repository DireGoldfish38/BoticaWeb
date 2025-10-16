import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white/70 backdrop-blur-md shadow-md fixed w-full top-0 left-0 z-50">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo con enlace al inicio */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-bold text-cyan-600"
        >
          <Link to="/" className="hover:text-cyan-500 transition-colors">
            💊 Botica<span className="text-gray-800">Web</span>
          </Link>
        </motion.h1>

        {/* Menú */}
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:flex items-center gap-8 text-gray-700 font-medium"
        >
          <li>
            <Link to="/" className="hover:text-cyan-600 transition-colors">
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/productos" className="hover:text-cyan-600 transition-colors">
              Productos
            </Link>
          </li>
          <li>
            <Link to="/contacto" className="hover:text-cyan-600 transition-colors">
              Contacto
            </Link>
          </li>
        </motion.ul>

        {/* Botón */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:block"
        >
          <Link
            to="/auth/login"
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg shadow-md transition-transform hover:scale-105"
          >
            Iniciar sesión
          </Link>
        </motion.div>
      </nav>
    </header>
  );
}
