import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaIdCard, FaBuilding, FaLock } from "react-icons/fa";
import { useState } from "react";

function Register() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  // Chequeo de seguridad de contraseña
  const getStrength = () => {
    if (password.length < 6) return "Débil";
    if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password))
      return "Fuerte";
    return "Media";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-900 px-4 relative overflow-hidden">
      {/* Fondo decorativo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/patterns/memphis-mini.png')] opacity-20"
      ></motion.div>

      {/* Contenedor */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="bg-white/20 backdrop-blur-lg shadow-2xl rounded-2xl p-10 w-full max-w-4xl relative z-10 border border-white/30"
      >
        {/* Logo */}
        <div className="flex items-center justify-center mb-6">
          <img src="/logo192.png" alt="logo" className="w-14 h-14 mr-2" />
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">Gestión360</h1>
        </div>

        {/* Título */}
        <h2 className="text-2xl font-bold text-center text-white">Crea tu cuenta 🚀</h2>
        <p className="text-center text-gray-300 mb-6">Tu registro te tomará solo 1 minuto ✨</p>

        {/* --- Datos personales --- */}
        <h3 className="text-white font-semibold mb-3">Datos personales</h3>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nombre */}
          <div>
            <label className="block text-white font-bold mb-1">Nombre</label>
            <div className="relative">
              <FaUser className="absolute top-3 left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Ingresa tu nombre"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Apellido */}
          <div>
            <label className="block text-white font-bold mb-1">Apellido</label>
            <div className="relative">
              <FaUser className="absolute top-3 left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Ingresa tu apellido"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Correo */}
          <div>
            <label className="block text-white font-bold mb-1">Correo</label>
            <div className="relative">
              <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
              <input
                type="email"
                placeholder="correo@ejemplo.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Documento */}
          <div>
            <label className="block text-white font-bold mb-1">Documento</label>
            <div className="relative">
              <FaIdCard className="absolute top-3 left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Cédula o documento"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* NIT */}
          <div>
            <label className="block text-white font-bold mb-1">NIT</label>
            <div className="relative">
              <FaBuilding className="absolute top-3 left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Número de NIT"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Fecha de nacimiento */}
          <div>
            <label className="block text-white font-bold mb-1">Fecha de nacimiento</label>
            <input
              type="date"
              className="w-full px-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Sexo */}
          <div>
            <label className="block text-white font-bold mb-1">Sexo</label>
            <select className="w-full px-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option>Selecciona</option>
              <option>Masculino</option>
              <option>Femenino</option>
              <option>Otro</option>
            </select>
          </div>

          {/* Municipio */}
          <div>
            <label className="block text-white font-bold mb-1">Municipio</label>
            <input
              type="text"
              placeholder="Tu municipio"
              className="w-full px-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </form>

        {/* --- Datos de acceso --- */}
        <h3 className="text-white font-semibold mt-8 mb-3">Datos de acceso</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contraseña */}
          <div>
            <label className="block text-white font-bold mb-1">Contraseña</label>
            <div className="relative">
              <FaLock className="absolute top-3 left-3 text-gray-400" />
              <input
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 border focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            {/* Barra de seguridad */}
            <div
              className={`h-2 mt-2 rounded-lg ${
                getStrength() === "Débil"
                  ? "bg-red-500 w-1/4"
                  : getStrength() === "Media"
                  ? "bg-yellow-400 w-2/4"
                  : "bg-green-500 w-3/4"
              }`}
            ></div>
            <p className="text-xs text-gray-200 mt-1">Seguridad: {getStrength()}</p>
          </div>

          {/* Confirmar contraseña */}
          <div>
            <label className="block text-white font-bold mb-1">Confirmar contraseña</label>
            <input
              type="password"
              placeholder="Repite la contraseña"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 ${
                confirm && confirm !== password
                  ? "border-red-500 focus:ring-red-500 bg-red-50"
                  : "bg-white/80 focus:ring-blue-400"
              }`}
            />
            {confirm && confirm !== password && (
              <p className="text-xs text-red-400 mt-1">Las contraseñas no coinciden</p>
            )}
          </div>
        </div>

        {/* Botón */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px #3b82f6" }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="mt-8 w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold shadow-lg hover:opacity-90 transition"
        >
          Registrarse
        </motion.button>

        {/* Link */}
        <p className="mt-4 text-center text-sm text-gray-200">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="font-bold text-white hover:underline">
            Inicia Sesión
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;
