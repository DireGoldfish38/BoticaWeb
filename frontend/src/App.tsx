import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeView from "./views/HomeView";
import LoginView from "./views/LoginView";
import RegisterView from "./views/RegisterView";
import AdminView from "./views/AdminView";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
return ( <BrowserRouter> <Routes>
{/* 🏠 Página principal */}
<Route path="/" element={<HomeView />} />

```
    {/* 🔐 Rutas públicas */}
    <Route path="/auth/login" element={<LoginView />} />
    <Route path="/auth/register" element={<RegisterView />} />

    {/* 🔒 Ruta protegida */}
    <Route
      path="/admin"
      element={
        <ProtectedRoute>
          <AdminView />
        </ProtectedRoute>
      }
    />

    {/* 🚫 Ruta por defecto (redirige al Home) */}
    <Route path="*" element={<HomeView />} />
  </Routes>
</BrowserRouter>

);
}
