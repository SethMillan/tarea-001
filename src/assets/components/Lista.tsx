export interface Productos {
  id: number;
  nombre: string;
  cantidad: number;
  precio: number;
  descripcion: string;
}

const Lista = ({ nombre, cantidad, precio, descripcion }: Productos) => {
  return (
    <div className=" w-[350px] h-auto rounded-xl bg-[#E6E1C5] py-4 px-4 my-4 hover:scale-102 cursor-pointer">
      <div className="flex w-full justify-between">
        <h1 className="text-xl font-semibold">{nombre}</h1>
        <p className=" text-gray-600 italic pr-1">${precio}</p>
      </div>
      <p className=" text-gray-600 pt-1">{descripcion}</p>
      <div className="flex justify-end">
      <div className=" w-30 rounded-4xl flex justify-center mt-2 bg-gray-50 font-semibold">
        <p>{cantidad} unidades</p>
      </div>
      </div>
    </div>
  );
};

export default Lista;
