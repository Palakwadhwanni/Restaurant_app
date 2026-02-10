export default function Cart({ cart = [], setPage }) {
  if (cart.length === 0) {
    return (
      <div className="page cart">
        <button onClick={() => setPage("menu")}>← Back</button>
        <h2>Your Cart is empty 🛒</h2>
      </div>
    );
  }

  const grandTotal = cart.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="page cart">
      <button onClick={() => setPage("menu")}>← Back</button>

      <h2>Your Cart</h2>

      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <img src={item.image} alt={item.name} />

          <div>
            <h4>{item.name}</h4>
            <p>Qty: {item.qty}</p>

            {item.addons?.length > 0 && (
              <ul>
                {item.addons.map((a, i) => (
                  <li key={i}>
                    {a.name} (+₹{a.price})
                  </li>
                ))}
              </ul>
            )}

            <strong>₹{item.total}</strong>
          </div>
        </div>
      ))}

      <h3>Total: ₹{grandTotal}</h3>

      <button onClick={() => setPage("thankyou")}>
        Confirm Order
      </button>
    </div>
  );
}
