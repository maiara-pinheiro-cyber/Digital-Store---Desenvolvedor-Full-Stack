import starIcon from "../../assets/star-icon.svg";
import { formatarPreco } from "../../utils/formatarPreco";
import "./style.css";

function BuyBox({
  name,
  reference,
  stars,
  rating,
  price,
  priceDiscount,
  description,
  children,
}) {
  return (
    <div className="buybox">
      <h1 className="buybox-nome">{name}</h1>
      <p className="buybox-referencia">{reference}</p>

      <div className="buybox-avaliacao">
        <span className="buybox-estrelas">
          {stars}
          <img src={starIcon} alt="" width="16" height="16" />
        </span>
        <span className="buybox-total">({rating} avaliações)</span>
      </div>

      <div className="buybox-precos">
        {priceDiscount ? (
          <>
            <span className="buybox-preco-antigo">{formatarPreco(price)}</span>
            <span className="buybox-preco">{formatarPreco(priceDiscount)}</span>
          </>
        ) : (
          <span className="buybox-preco">{formatarPreco(price)}</span>
        )}
      </div>

      <p className="buybox-rotulo">Descrição do produto</p>
      <p className="buybox-descricao">{description}</p>

      <div className="buybox-opcoes">{children}</div>

      <button type="button" className="buybox-comprar">
        COMPRAR
      </button>
    </div>
  );
}

export default BuyBox;
