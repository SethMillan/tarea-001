import React, { useState } from "react";
import type { Productos } from "./Lista";

// Props que recibe el formulario
interface FormularioProps {
  onAgregarProducto: (producto: Omit<Productos, "id">) => void; // Función para agregar producto
}

const Formulario = ({ onAgregarProducto }: FormularioProps) => {
  // useState - Estado interno del formulario
  /*
    A como entendi al useState le pasamos la varible que se lee que en este caso es formData
    setFormData es la funcion para cambiar y lo que le pasamos al use state es el valor inicial
    el flujo como tal es algo como creamos el estado de la lista en la parte del app.tsx
    ahi mero le metemos los productos que tenemos
    lei que internamente react lo que hace es decir "este es el estado actual, vamos a agregar
    cosas mediante esta funcion (la de setProducts)" y ya con eso hace que se vaya renderizando 
  
  */
  const [formData, setFormData] = useState({
    nombre: "",
    cantidad: 0,
    precio: 0,
    descripcion: "",
  });

  // Funcion para manejar cambios en los inputs
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  // Funcion para enviar el formulario
  const handleSubmit = () => {
    // madres de validacion para que no se agreguen cosas vacias
    if (!formData.nombre.trim()) {
      alert("El nombre es obligatorio");
      return;
    }
    if (formData.cantidad <= 0) {
      alert("La cantidad debe ser mayor a 0");
      return;
    }
    if (formData.precio <= 0) {
      alert("El precio debe ser mayor a 0");
      return;
    }

    // aqui ya deberia tener la info entonces le mandamos la info con el onAgregar
    onAgregarProducto(formData);

    // limpiamos formulario
    setFormData({
      nombre: "",
      cantidad: 0,
      precio: 0,
      descripcion: "",
    });
  };

  // puro diseño chido
  return (
    <div className="w-[400px] bg-white rounded-xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Agregar Producto
      </h2>

      <div className="space-y-4">
        <div>
          <p className="block text-sm font-medium text-gray-700 mb-2">
            Nombre del Producto
          </p>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Mouse Gamer RGB 400 xd"
          />
        </div>
        <div>
          <p className="block text-sm font-medium text-gray-700 mb-2">
            Cantidad
          </p>
          <input
            type="number"
            name="cantidad"
            value={formData.cantidad}
            onChange={handleChange}
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
          />
        </div>
        <div>
          <p className="block text-sm font-medium text-gray-700 mb-2">
            Precio ($)
          </p>
          <input
            type="number"
            name="precio"
            value={formData.precio}
            onChange={handleChange}
            min="0"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0.00"
          />
        </div>

¿        <div>
          <p className="block text-sm font-medium text-gray-700 mb-2">
            Descripción
          </p>
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            placeholder="Descripción del producto..."
          />
        </div>
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          Agregar Producto
        </button>
      </div>
    </div>
  );
};

export default Formulario;
