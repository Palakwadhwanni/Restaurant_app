import { useState } from "react";
import FrontPage from "./Components/FrontPage";
import Menu from "./Components/Menu";
import Cart from "./Components/Cart";
import ThankYou from "./Components/ThankYou";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("menu");
  const [cart, setCart] = useState([]);

  if (!user) return <FrontPage setUser={setUser} />;

  if (page === "cart")
    return <Cart cart={cart} setCart={setCart} setPage={setPage} />;

  if (page === "thankyou")
    return <ThankYou setPage={setPage} setCart={setCart} />;

  return (
    <Menu
      user={user}
      cart={cart}
      setCart={setCart}
      setPage={setPage}
    />
  );
}
