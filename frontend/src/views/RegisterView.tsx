import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import type { RegisterForm } from "../types";
import ErrorMessage from "../components/ErrorMessage";
import api from "../config/axios";

export default function RegisterView() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialValues: RegisterForm = {
    name: "",
    email: "",
    handle: location?.state?.handle || "",
    password: "",
    password_confirmation: "",
  };

  const {
    register,
    watch,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: initialValues });

  const password = watch("password");

  const handleRegister = async (formData: RegisterForm) => {
    try {
      const { data } = await api.post(`/auth/register`, formData);
      toast.success(data);
      reset();
      navigate("/auth/login");
    } catch (error: unknown) {
      if (isAxiosError(error) && error.response) {
        toast.error(error.response.data.error || "Error al registrar usuario ❌");
      } else {
        toast.error("Ocurrió un error inesperado ❌");
      }
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-100 via-white to-cyan-100 px-6">
      {/* Logo superior */}
      <Link
        to="/"
        className="absolute top-6 left-6 text-2xl font-extrabold text-cyan-600 hover:text-cyan-800 transition-colors"
      >
        💊 Botica<span className="text-gray-800">Web</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-10"
      >
        <h1 className="text-4xl font-extrabold text-center text-cyan-600 mb-8">
          Crear cuenta en <span className="text-gray-800">BoticaWeb</span>
        </h1>

        <form onSubmit={handleSubmit(handleRegister)} className="space-y-6">
          {/* Nombre */}
          <div>
            <label
              htmlFor="name"
              className="block text-gray-600 font-semibold mb-1"
            >
              Nombre completo
            </label>
            <input
              id="name"
              type="text"
              placeholder="Tu nombre"
              className="w-full bg-slate-100 border-none p-3 rounded-lg focus:ring-2 focus:ring-cyan-400 outline-none"
              {...register("name", { required: "El nombre es obligatorio" })}
            />
            {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-gray-600 font-semibold mb-1"
            >
              E-mail
            </label>
            <input
              id="email"
              type="email"
              placeholder="Correo electrónico"
              className="w-full bg-slate-100 border-none p-3 rounded-lg focus:ring-2 focus:ring-cyan-400 outline-none"
              {...register("email", {
                required: "El Email es obligatorio",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "E-mail no válido",
                },
              })}
            />
            {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
          </div>

          {/* Handle */}
          <div>
            <label
              htmlFor="handle"
              className="block text-gray-600 font-semibold mb-1"
            >
              Nombre de usuario
            </label>
            <input
              id="handle"
              type="text"
              placeholder="Ejemplo: juanperez"
              className="w-full bg-slate-100 border-none p-3 rounded-lg focus:ring-2 focus:ring-cyan-400 outline-none"
              {...register("handle", {
                required: "El handle es obligatorio",
              })}
            />
            {errors.handle && (
              <ErrorMessage>{errors.handle.message}</ErrorMessage>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-gray-600 font-semibold mb-1"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              placeholder="Mínimo 8 caracteres"
              className="w-full bg-slate-100 border-none p-3 rounded-lg focus:ring-2 focus:ring-cyan-400 outline-none"
              {...register("password", {
                required: "El Password es obligatorio",
                minLength: {
                  value: 8,
                  message: "El password debe tener al menos 8 caracteres",
                },
              })}
            />
            {errors.password && (
              <ErrorMessage>{errors.password.message}</ErrorMessage>
            )}
          </div>

          {/* Confirmar password */}
          <div>
            <label
              htmlFor="password_confirmation"
              className="block text-gray-600 font-semibold mb-1"
            >
              Repetir contraseña
            </label>
            <input
              id="password_confirmation"
              type="password"
              placeholder="Confirma tu contraseña"
              className="w-full bg-slate-100 border-none p-3 rounded-lg focus:ring-2 focus:ring-cyan-400 outline-none"
              {...register("password_confirmation", {
                required: "Repetir el password es obligatorio",
                validate: (value) =>
                  value === password || "Las contraseñas no coinciden",
              })}
            />
            {errors.password_confirmation && (
              <ErrorMessage>
                {errors.password_confirmation.message}
              </ErrorMessage>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 rounded-lg shadow-md transition-transform transform hover:scale-105"
          >
            Crear Cuenta
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          ¿Ya tienes una cuenta?{" "}
          <Link
            to="/auth/login"
            className="text-cyan-600 font-semibold hover:underline"
          >
            Inicia sesión aquí
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
