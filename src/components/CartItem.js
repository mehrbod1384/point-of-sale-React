import { formatCurrency } from "../App";

export default function CartItem({
  name,
  qty,
  img,
  price,
  onDecQty,
  onIncQty,
}) {
  return (
    <div className="cart-item">
      <div className="flex">
        <span>{name}</span>
        <span className="qty">{qty}</span>
      </div>
      <img src={img} alt="" className="product-img" />
      <div className="flex">
        <span>{formatCurrency(price * qty)} تومان</span>
        <div className="flex btn">
          <button className="btn-remove btn" onClick={onDecQty}>
            -
          </button>
          <button className="btn-add btn" onClick={onIncQty}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}
