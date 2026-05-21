import { useState, useEffect, use } from "react";
import Product from "../components/Product";
import  {CarritoContext}  from "../components/CarritoContext";
import CarritoButton from "../components/CarritoButton";



export default function PokesList() {
  const [cart, setCart] = useState([]);
  const [precio, setPrecio] = useState(0);
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const {carrito} = use(CarritoContext);


  useEffect(() => {
    const fetchPokemons = async () => {
      const ids = Array.from({ length: 10 }, () => Math.floor(Math.random() * 151) + 1);

      const results = await Promise.all(
      ids.map((id) => 
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
          .then((r) => r.json())
          .then((data) => ({
            ...data,
            price: Math.floor(Math.random() * 200) + 50 
          }))
      )
    );
     setPokemons(results);
    setLoading(false);
  };

  fetchPokemons();
}, []);

  const handleAddToCart = (pokemon) => {
    setCart([...cart, pokemon]);
    setPrecio(precio + pokemon.price);
  };

  return (

    <div>

      <h1>Catálogo de Pokemones</h1>
      <div className="pokemones-list">
        {pokemons.map((pokemon) => (
          <Product
            key={pokemon.id}
            pokemon={pokemon}
            onAddToCart={handleAddToCart}
          />
        ))}

      </div>

      <CarritoButton />
      {carrito == 'mostrar' && (
      <div className="carrito">
        <h2>Carrito</h2>
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - {item.price}
            </li>
          ))}
        </ul>
        <h3>Total: {precio}</h3>

      </div> )}
    </div>
  );
}