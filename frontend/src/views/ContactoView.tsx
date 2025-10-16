import { motion } from "framer-motion";
import Header from "../components/Header";

export default function ContactoView() {
  return (
    <>
      <Header />

      <main className="bg-gradient-to-r from-cyan-100 via-white to-cyan-100 min-h-screen flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-2xl shadow-lg p-10 max-w-lg text-center"
        >
          <h1 className="text-4xl font-bold text-cyan-600 mb-4">Contáctanos</h1>
          <p className="text-gray-600 mb-6">
            Si tienes alguna consulta o sugerencia, no dudes en escribirnos.
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <input
              type="email"
              placeholder="Tu correo"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <textarea
              placeholder="Tu mensaje"
              rows={4}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            ></textarea>

            <button
              type="submit"
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg shadow-md transition-transform hover:scale-105"
            >
              Enviar mensaje
            </button>
          </form>
        </motion.div>
      </main>
    </>
  );
}
