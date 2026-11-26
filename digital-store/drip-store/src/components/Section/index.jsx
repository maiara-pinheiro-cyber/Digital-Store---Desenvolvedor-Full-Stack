import { Link } from "react-router-dom";
import "./style.css";

function Section({ title, titleAlign = "left", link, children }) {
  const classeTitulo =
    titleAlign === "center" ? "secao-cabecalho centro" : "secao-cabecalho";

  return (
    <section className="secao">
      <div className={classeTitulo}>
        <h2 className="secao-titulo">{title}</h2>
        {link && (
          <Link to={link.href} className="secao-link">
            {link.text}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default Section;
