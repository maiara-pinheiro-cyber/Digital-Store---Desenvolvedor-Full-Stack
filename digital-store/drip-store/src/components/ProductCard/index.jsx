import { Link } from "react-router-dom";
import { formatarPreco } from "../../utils/formatarPreco";
import "./style.css";

function ProductCard({ id, image, name, price, priceDiscount }) {
  return (
    <Link to={`/product/${id}`} className="card-produto">
      <img src={image} alt={name} width="292" height="321" />
      <h3 className="card-nome">{name}</h3>
      <div className="card-precos">
        {priceDiscount ? (
          <>
            <span className="card-preco riscado">{formatarPreco(price)}</span>
            <span className="card-preco">{formatarPreco(priceDiscount)}</span>
          </>
        ) : (
          <span className="card-preco">{formatarPreco(price)}</span>
        )}
      </div>
    </Link>
  );
}

export default ProductCard;
