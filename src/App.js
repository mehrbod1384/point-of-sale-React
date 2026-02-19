import { useEffect, useState } from "react";
import { hotDrinks } from "./data/products";
import Cart from "./components/Cart";
import Products from "./components/Products";
import Main from "./components/Main";

export const formatCurrency = function (value) {
  return new Intl.NumberFormat("fa-IR").format(value);
};

export default function App() {
  const [products, setProducts] = useState(hotDrinks);
  const [cart, setCart] = useState([]);
  const [update, setUpdate] = useState(false);
  const [total, setTotal] = useState(0);

  const totalValue = cart
    .map((item) => item.price * item.qty)
    .reduce((acc, cur) => acc + cur, 0);

  useEffect(function () {
    const savedData = JSON.parse(localStorage.getItem("cart"));

    setCart(savedData ? savedData : []);
  }, []);

  useEffect(
    function () {
      setTotal(totalValue);
      localStorage.setItem("cart", JSON.stringify(cart));
    },
    [totalValue, cart],
  );

  function handleAddToCart(product) {
    setUpdate(!update);

    const existing = cart.find((item) => item.name === product.name);

    if (existing) {
      existing.qty++;
    } else {
      setCart((items) => [...items, product]);
    }
  }

  function handleClearCart() {
    setCart([]);
  }

  function handleDecQty(item) {
    setUpdate((update) => !update);

    item.qty--;

    if (item.qty === 0)
      setCart((items) => items.filter((i) => i.name !== item.name));
  }

  function handleIncQty(item) {
    setUpdate((update) => !update);

    item.qty++;
  }

  return (
    <Main>
      <Products
        products={products}
        setProducts={setProducts}
        handleAddToCart={handleAddToCart}
      />
      <Cart
        cart={cart}
        total={total}
        handleClearCart={handleClearCart}
        onDecQty={handleDecQty}
        onIncQty={handleIncQty}
      />
    </Main>
  );
}
