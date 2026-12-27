import { useEffect, useState } from "react";
import { eventBus } from "./eventBus";

export default function Header() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    return eventBus.on("CART_UPDATE", (event) => {
      setCartCount(event.count);
    });
  }, []);

  return (
    <section>
      <h2>Header</h2>
      <p>Cart: {cartCount}</p>
    </section>
  );
}
