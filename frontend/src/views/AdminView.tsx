import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminView() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("AUTH_TOKEN");
    const name = localStorage.getItem("USER_NAME");

    // Si no hay token, redirige al login
    if (!token) {
      navigate("/auth/login");
    } else {
      setUserName(name);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("AUTH_TOKEN");
    localStorage.removeItem("USER_NAME");
    localStorage.removeItem("USER_EMAIL");
    navigate("/auth/login");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-cyan-100 via-white to-cyan-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-lg text-center"
      >
        <h1 className="text-4xl font-extrabold text-cyan-600 mb-6">
          Panel de Administración
        </h1>
        <p className="text-gray-700 text-lg mb-8">
          ¡Bienvenido <span className="font-semibold">{userName}</span>! 👋
        </p>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition"
        >
          Cerrar sesión
        </button>
      </motion.div>
    </main>
  );
}
