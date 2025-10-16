import { motion } from "framer-motion";
import Header from "../components/Header";
import SearchForm from "../components/SearchForm";
import { Link } from "react-router-dom";

export default function HomeView() {
  return (
    <>
      <Header />

      <main className="bg-gradient-to-r from-cyan-100 via-white to-cyan-100 min-h-screen flex items-center justify-center px-6 lg:px-0">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          
          {/* Texto principal */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-center lg:text-left"
          >
            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Todas tus{" "}
              <span className="text-cyan-500 drop-shadow-md">Medicinas</span>{" "}
              en un solo lugar
            </h1>

            <p className="text-slate-700 text-lg lg:text-xl max-w-md mx-auto lg:mx-0">
              Encuentra y adquiere tus productos de salud con facilidad y
              confianza. Únete a más de{" "}
              <span className="text-cyan-600 font-semibold">200 mil personas</span>{" "}
              que cuidan su bienestar con nosotros.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <SearchForm />
              <Link
                to="/productos"
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg shadow-lg transition-transform transform hover:scale-105 text-center">
                Ver Productos
              </Link>
            </div>
          </motion.div>

          {/* Imagen o ilustración */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <img
              src="/vite.svg"
              alt="Medicinas"
              className="w-[400px] h-auto drop-shadow-lg"
            />
          </motion.div>
        </div>
      </main>
    </>
  );
}
