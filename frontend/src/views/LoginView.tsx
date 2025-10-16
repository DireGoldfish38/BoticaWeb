import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { isAxiosError } from "axios";
import { motion } from "framer-motion";
import ErrorMessage from "../components/ErrorMessage";
import { LoginForm } from "../types";
import api from "../config/axios";

export default function LoginView() {
  const navigate = useNavigate();

  const initialValues: LoginForm = {
    email: "",
    password: "",
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: initialValues });

  const handleLogin = async (formData: LoginForm) => {
    try {
      const { data } = await api.post("/auth/login", formData);

      // ✅ Guarda token y datos del usuario
      localStorage.setItem("AUTH_TOKEN", data.token);
      localStorage.setItem("USER_NAME", data.user.name);
      localStorage.setItem("USER_EMAIL", data.user.email);

      toast.success(`Bienvenido ${data.user.name} 👋`);
      navigate("/admin");
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        toast.error(error.response.data.error);
      } else {
        toast.error("Error al iniciar sesión");
      }
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-r from-cyan-100 via-white to-cyan-100 px-6">
      {/* 🔹 Logo superior que lleva al Home */}
      <Link
        to="/"
        className="absolute top-6 left-6 text-2xl font-extrabold text-cyan-600 hover:text-cyan-800 transition-colors"
      >
        💊 Botica<span className="text-gray-800">Web</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md"
      >
        <h1 className="text-4xl font-extrabold text-center text-cyan-600 mb-8">
          Iniciar Sesión
        </h1>

        <form
          onSubmit={handleSubmit(handleLogin)}
          className="space-y-6"
          noValidate
        >
          {/* EMAIL */}
          <div>
            <label
              htmlFor="email"
              className="text-gray-600 text-sm font-semibold block mb-2"
            >
              Correo Electrónico
            </label>
            <input
              id="email"
              type="email"
              placeholder="Tu correo"
              className="w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-cyan-400 outline-none"
              {...register("email", {
                required: "El email es obligatorio",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "E-mail no válido",
                },
              })}
            />
            {errors.email && (
              <ErrorMessage>{errors.email.message}</ErrorMessage>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label
              htmlFor="password"
              className="text-gray-600 text-sm font-semibold block mb-2"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              placeholder="Tu contraseña"
              className="w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-cyan-400 outline-none"
              {...register("password", {
                required: "El password es obligatorio",
              })}
            />
            {errors.password && (
              <ErrorMessage>{errors.password.message}</ErrorMessage>
            )}
          </div>

          {/* BOTÓN DE ENTRAR */}
          <motion.input
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-600 text-white text-lg w-full py-3 rounded-lg font-bold cursor-pointer shadow-md"
            value="Entrar"
          />
        </form>

        <nav className="mt-8 text-center">
          <Link
            className="text-cyan-600 hover:text-cyan-800 text-sm font-semibold"
            to="/auth/register"
          >
            ¿No tienes cuenta?{" "}
            <span className="underline">Regístrate aquí</span>
          </Link>
        </nav>
      </motion.div>
    </main>
  );
}
