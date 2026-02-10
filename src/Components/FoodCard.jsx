export default function FoodCard({ food, addToCart }) {
  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />

      <div className="info">
        <h4>{food.name}</h4>
        <p className="price">₹{food.price}</p>

        <div className="tags">
          <span className={food.type === "Veg" ? "veg" : "nonveg"}>
            {food.type}
          </span>
          <span>{food.category}</span>
        </div>

        <button onClick={addToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
