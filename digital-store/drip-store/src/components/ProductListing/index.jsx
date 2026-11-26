import ProductCard from "../ProductCard";
import "./style.css";

function ProductListing({ products }) {
  return (
    <div className="lista-produtos">
      {products.map((produto) => (
        <ProductCard
          key={produto.id}
          id={produto.id}
          image={produto.image}
          name={produto.name}
          price={produto.price}
          priceDiscount={produto.priceDiscount}
        />
      ))}
    </div>
  );
}

export default ProductListing;
