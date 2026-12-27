import { useState } from "react";
import { eventBus } from "./eventBus";

export default function Cart() {
  const [cartCount, setCartCount] = useState(0);

  function addToCart() {
    const count = cartCount + 1;
    setCartCount(count);
    eventBus.emit({ type: "CART_UPDATE", count });
  }

  return (
    <section>
      <h2>Cart</h2>
      <p>Cart: {cartCount}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </section>
  );
}
