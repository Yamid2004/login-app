import { Link } from "react-router-dom";

function App() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Bienvenido 🚀</h1>
      <div className="space-x-4">
        <Link
          to="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
        >
          Iniciar Sesión
        </Link>
        <Link
          to="/register"
          className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700"
        >
          Registrarse
        </Link>
      </div>
    </div>
  );
}

export default App;
