import { useState } from "react";
import Formulario from "./assets/components/Formulario";
import Lista, { type Productos } from "./assets/components/Lista";

function App() {
  // useState para manejar la lista de productos
  const [products, setProducts] = useState<Productos[]>([
    {
      id: 1,
      nombre: "Producto 1",
      cantidad: 10,
      precio: 100,
      descripcion: "Lorem ipsum dolor sit amet consectetur adipiscing elit duis turpis, sociis blandit curabitur enim ac eros nostra phasellus a interdum.",
    },
    {
      id: 2,
      nombre: "Producto 2",
      cantidad: 20,
      precio: 200,
      descripcion: "Lorem ipsum dolor sit amet consectetur adipiscing elit duis turpis, sociis blandit curabitur enim ac eros nostra phasellus a interdum.",
    },
    {
      id: 3,
      nombre: "Producto 3",
      cantidad: 30,
      precio: 300,
      descripcion: "Lorem ipsum dolor sit amet consectetur adipiscing elit duis turpis, sociis blandit curabitur enim ac eros nostra phasellus a interdum.",
    },
  ]);

  // Función para agregar un nuevo producto
  const agregarProducto = (nuevoProducto: Omit<Productos, 'id'>) => {
    // Generar nuevo ID
    const nuevoId = products.length + 1;
    
    // Crear producto completo con ID
    const productoCompleto: Productos = {
      ...nuevoProducto,
      id: nuevoId
    };
    
    // Agregar a la lista
    setProducts(prev => [...prev, productoCompleto]);
    
    console.log('Producto agregado:', productoCompleto);
  };

  return (
    <>
      <div className="w-full h-screen bg-[#d4cb92e1] flex items-center justify-center">
        <div className="absolute right-8 top-8">
          <p className="text-xl font-semibold text-gray-900 mb-4">
            Lista de productos ({products.length})
          </p>
          <div className="max-h-160 overflow-y-auto w-[400px] flex flex-col items-center" >
            {products.map((product) => (
              <Lista key={product.id} {...product} />
            ))}
          </div>
        </div>
        
        {/* Formulario ahora recibe la función para agregar productos */}
        <Formulario onAgregarProducto={agregarProducto} />
      </div>
    </>
  );
}

export default App;