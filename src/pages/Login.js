import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUser, FaLock } from "react-icons/fa";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-blue-950 relative overflow-hidden">
  {/* Fondo animado con textura */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.1 }}
    transition={{ duration: 1.5 }}
    className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/patterns/memphis-mini.png')] opacity-10"
  ></motion.div>

      {/* Contenedor del login */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="bg-white/20 backdrop-blur-lg shadow-2xl rounded-2xl p-10 w-full max-w-md relative z-10 border border-white/30"
      >
        {/* Logo animado */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <img
            src="logo360.png"
            alt="Logo"
            className="w-500 h-1000"
          />
        </motion.div>

        <h2 className="text-3xl font-bold text-center text-white mb-6 drop-shadow-lg">
          INICIAR SESIÓN
        </h2>

        <form className="space-y-5">
          {/* Usuario */}
          <div className="relative">
            <FaUser className="absolute top-3 left-3 text-gray-300 text-lg" />
            <input
              type="text"
              placeholder="Usuario"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Contraseña */}
          <div className="relative">
            <FaLock className="absolute top-3 left-3 text-gray-300 text-lg" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
            </button>
          </div>

          {/* Botón ingresar */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px #3b82f6" }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition"
          >
            Ingresar
          </motion.button>
        </form>

        {/* Links extras */}
        <div className="mt-6 text-center space-y-2">
          <Link to="/forgot-password" className="text-sm text-gray-200 hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
          <p className="text-sm text-gray-200">
            ¿No tienes cuenta?{" "}
            <Link to="/register" className="font-bold text-white hover:underline">
              Regístrate
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;

