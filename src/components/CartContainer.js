import CartItem from "./CartItem";

export default function CartContainer({ cart, setUpdate, onDecQty, onIncQty }) {
  return (
    <div className="cart-container">
      {cart.length === 0 ? (
        <h1>سبد خالی است </h1>
      ) : (
        cart.map((item) => (
          <CartItem
            name={item.name}
            qty={item.qty}
            img={item.img}
            price={item.price}
            key={item.name}
            onDecQty={() => onDecQty(item)}
            onIncQty={() => onIncQty(item)}
          />
        ))
      )}
    </div>
  );
}
