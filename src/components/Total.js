import { formatCurrency } from "../App";

export default function Total({ total }) {
  return (
    <div className="total flex">
      <div style={{ alignSelf: "center" }}>
        جمع کل : <span className="total-price">{formatCurrency(total)}</span>
      </div>

      <button className="btn-order">تکمیل خرید</button>
    </div>
  );
}
