import { Link } from "react-router-dom";
import "./style.css";

function InfoLinks({ title, informations }) {
  return (
    <div className="info-links">
      <h3 className="info-titulo">{title}</h3>
      <ul>
        {informations.map((informacao) => (
          <li key={informacao.text}>
            {informacao.link ? (
              <Link to={informacao.link}>{informacao.text}</Link>
            ) : (
              <span>{informacao.text}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InfoLinks;
