import ProductsList from "./ProductList";
import ProductsContainer from "./ProductsContainer";

export default function Products({ products, setProducts, handleAddToCart }) {
  return (
    <section className="products">
      <h1>محصولات</h1>
      <ProductsList setProducts={setProducts} />
      <ProductsContainer
        products={products}
        handleAddToCart={handleAddToCart}
      />
    </section>
  );
}
