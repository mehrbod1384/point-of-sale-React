import { useRef } from "react";
import { hotDrinks, coldDrinks, dessert, shake } from "../data/products";

export default function ProductsList({ setProducts }) {
  const hotDrinksList = useRef(null);
  const coldDrinksList = useRef(null);
  const dessertList = useRef(null);
  const shakeList = useRef(null);

  function handleProductList(e) {
    const list = e.target;

    if (!list.classList.contains("pr-li") || list.classList.contains("active"))
      return;

    const productsList = [
      hotDrinksList.current,
      coldDrinksList.current,
      dessertList.current,
      shakeList.current,
    ];

    productsList.forEach((list) => list.classList.remove("active"));

    if (list === hotDrinksList.current) setProducts(hotDrinks);
    if (list === coldDrinksList.current) setProducts(coldDrinks);
    if (list === dessertList.current) setProducts(dessert);
    if (list === shakeList.current) setProducts(shake);

    list.classList.add("active");
  }

  return (
    <div className="product-list" onClick={(e) => handleProductList(e)}>
      <li className="pr-li hot-drinks active" ref={hotDrinksList}>
        نوشیدنی های گرم
      </li>
      <li className="pr-li cold-drinks" ref={coldDrinksList}>
        نوشیدنی های سرد
      </li>
      <li className="pr-li dessert" ref={dessertList}>
        دسر ها
      </li>
      <li className="pr-li shake" ref={shakeList}>
        شیک ها
      </li>
    </div>
  );
}
