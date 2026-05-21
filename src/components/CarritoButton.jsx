import { use } from 'react';
import { CarritoContext } from './CarritoContext';

function CarritoButton() {
  const { carrito, toggleCarrito } = use(CarritoContext);

  return (
    <button className='carrito-boton'
      onClick={toggleCarrito}
     
    >
      mostrar carrito
    </button>
  );
}

export default CarritoButton;