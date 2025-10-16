import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function SearchForm() {
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      console.log("Buscando:", query);
      // Aquí puedes conectar con tu backend (API de productos)
    }
  };

  return (
    <motion.form
      onSubmit={handleSearch}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex items-center bg-white rounded-full shadow-md overflow-hidden w-full sm:w-auto"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar medicinas..."
        className="px-5 py-3 w-64 sm:w-80 focus:outline-none text-gray-700"
      />
      <button
        type="submit"
        className="bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded-r-full transition-transform hover:scale-105"
      >
        <Search size={22} />
      </button>
    </motion.form>
  );
}
