import { formatCurrency } from "../App";

export default function Product({ name, img, price, onClick }) {
  const product = { name, img, price, qty: 1 };

  return (
    <div className="product" onClick={() => onClick(product)}>
      <strong>{name}</strong>
      <img src={img} alt="product" className="product-img" />
      <span style={{ alignSelf: "center" }}>{formatCurrency(price)} تومان</span>
    </div>
  );
}
