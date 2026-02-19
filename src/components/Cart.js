import CartContainer from "./CartContainer";
import CartNav from "./CartNav";
import Total from "./Total";

export default function Cart({
  cart,
  total,
  handleClearCart,
  onDecQty,
  onIncQty,
}) {
  return (
    <section className="cart">
      <CartNav handleClearCart={handleClearCart} />
      <CartContainer cart={cart} onDecQty={onDecQty} onIncQty={onIncQty} />
      <Total total={total} />
    </section>
  );
}
