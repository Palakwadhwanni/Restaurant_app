import { useState } from "react";
import FoodCard from "./FoodCard";
import AddToCartPopup from "./AddToCartPopup";

const foods = [
  {
    id: 1,
    name: "Idli Sambhar",
    price: 40,
    type: "Veg",
    category: "South Indian",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
    addons: [
      { id: 1, name: "Extra Sambhar", price: 10 },
      { id: 2, name: "Extra Chutney", price: 10 }
    ]
  },
  {
    id: 2,
    name: "Masala Dosa",
    price: 70,
    type: "Veg",
    category: "South Indian",
    image:
      "https://images.unsplash.com/photo-1604908177225-6c59f3f8c1a9",
    addons: [
      { id: 1, name: "Butter", price: 15 },
      { id: 2, name: "Cheese", price: 25 }
    ]
  },
  {
    id: 3,
    name: "Butter Chicken",
    price: 220,
    type: "Non-Veg",
    category: "North Indian",
    image:
      "https://images.unsplash.com/photo-1626776871350-cf3a9c8f7c1d",
    addons: [
      { id: 1, name: "Extra Gravy", price: 30 },
      { id: 2, name: "Butter Naan", price: 40 }
    ]
  }
];

export default function Menu({ user, setPage, cart, setCart }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedFood, setSelectedFood] = useState(null);

  const filteredFoods = foods.filter(
    (f) =>
      (filter === "All" ||
        f.type === filter ||
        f.category === filter) &&
      f.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="page menu">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <h2>Hello, {user.name} 👋</h2>

        <div
          style={{ position: "relative", cursor: "pointer" }}
          onClick={() => setPage("cart")}
        >
          🛒
          {totalQty > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-10px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                fontSize: "12px",
                padding: "2px 6px"
              }}
            >
              {totalQty}
            </span>
          )}
        </div>
      </div>

      <input
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Veg</option>
        <option>Non-Veg</option>
        <option>South Indian</option>
        <option>North Indian</option>
      </select>

      {filteredFoods.map((food) => (
        <FoodCard
          key={food.id}
          food={food}
          addToCart={() => setSelectedFood(food)}
        />
      ))}

      {selectedFood && (
        <AddToCartPopup
          item={selectedFood}
          onClose={() => setSelectedFood(null)}
          addToCart={(cartItem) => {
            setCart([...cart, cartItem]);
            setSelectedFood(null);
            setPage("cart");
          }}
        />
      )}
    </div>
  );
}
