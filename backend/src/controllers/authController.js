import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
  try {
    const { name, email, handle, password } = req.body;

    // Verifica si ya existe el correo o handle
    const existingUser = await User.findOne({ $or: [{ email }, { handle }] });
    if (existingUser) {
      return res.status(400).json({ error: "Correo o usuario ya registrado" });
    }

    // Crea nuevo usuario
    const user = new User({ name, email, handle, password });
    await user.save();

    res.status(201).json({ message: "Usuario registrado correctamente ✅" });
  } catch (error) {
    console.error("❌ Error al registrar:", error);
    res.status(500).json({ error: "Error al registrar usuario" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Busca el usuario
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

    // Verifica contraseña
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword)
      return res.status(401).json({ error: "Contraseña incorrecta" });

    // Genera token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Envía token y datos del usuario
    res.json({
      token,
      user: {
        name: user.name,
        email: user.email,
        handle: user.handle,
      },
    });
  } catch (error) {
    console.error("❌ Error al iniciar sesión:", error);
    res.status(500).json({ error: "Error al iniciar sesión" });
  }
};
