import Product from "./Product";

export default function ProductsContainer({ products, handleAddToCart }) {
  return (
    <div className="products-container">
      {products.map((product) => (
        <Product
          name={product.name}
          img={product.img}
          price={product.price}
          key={product.id}
          onClick={handleAddToCart}
        />
      ))}
    </div>
  );
}
