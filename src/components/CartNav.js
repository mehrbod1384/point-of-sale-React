export default function CartNav({ handleClearCart }) {
  return (
    <div className="flex sticky">
      <h1>سبد خرید</h1>
      <button className="btn-clear" onClick={handleClearCart}>
        خالی کردن سبد
      </button>
    </div>
  );
}
