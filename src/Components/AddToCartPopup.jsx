import { useState } from "react";

export default function AddToCartPopup({ item, onClose, addToCart }) {
  const [qty, setQty] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const toggleAddon = (addon) => {
    setSelectedAddons(prev =>
      prev.includes(addon)
        ? prev.filter(a => a !== addon)
        : [...prev, addon]
    );
  };

  const addonsTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
  const totalPrice = (item.price + addonsTotal) * qty;

  return (
    <div className="popup-overlay">
      <div className="popup">
        <button className="close" onClick={onClose}>✖</button>

        <img src={item.image} alt={item.name} />
        <h2>{item.name}</h2>
        <p>{item.description}</p>

        {item.addons?.length > 0 && (
          <>
            <h4>Add-ons</h4>
            {item.addons.map(addon => (
              <label key={addon.id} className="addon">
                <input
                  type="checkbox"
                  onChange={() => toggleAddon(addon)}
                />
                {addon.name} (+₹{addon.price})
              </label>
            ))}
          </>
        )}

        <div className="qty">
          <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
          <span>{qty}</span>
          <button onClick={() => setQty(q => q + 1)}>+</button>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            addToCart({
              ...item,
              qty,
              addons: selectedAddons,
              total: totalPrice
            });
            onClose();
          }}
        >
          Add ₹{totalPrice}
        </button>
      </div>
    </div>
  );
}
