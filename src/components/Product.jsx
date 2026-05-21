export default function Product({ pokemon, onAddToCart }) {
  return (
    <div className="pokemones-cart">
      <img src={pokemon.sprites.front_default} alt={pokemon.name} width="80"/>
      <h3>{pokemon.name}</h3>
      <p>{pokemon.price}€</p>
      <button onClick={() => onAddToCart(pokemon)}>Agregar</button>
    </div>
  );
}
