import { createContext, useState } from 'react';

export const CarritoContext = createContext({
  carrito: ' ',
  toggleCarrito: () => {}
});

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState(' ');

  const toggleCarrito = () => {
    setCarrito((prevCarrito) => (prevCarrito === ' ' ? 'mostrar' : ' '));
  };

  return (
    <CarritoContext.Provider value={{ carrito, toggleCarrito }}>
      {children}
    </CarritoContext.Provider>
  );
};