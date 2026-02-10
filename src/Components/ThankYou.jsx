export default function ThankYou({ setPage, setCart }) {
  const done = () => {
    setCart([]);
    setPage("menu");
  };

  return (
    <div className="page thankyou">
      <h1>Thank You! 🎉</h1>
      <p>Your order has been placed successfully.</p>

      <button onClick={done}>Order More</button>
    </div>
  );
}
