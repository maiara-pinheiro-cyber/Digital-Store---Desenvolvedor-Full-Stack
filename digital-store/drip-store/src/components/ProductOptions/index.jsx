import { useState } from "react";
import "./style.css";

function ProductOptions({ options, radius, shape = "square", type = "text" }) {
  const [selecionada, setSelecionada] = useState(null);

  return (
    <div className="opcoes-produto">
      {options.map((opcao) => {
        const estilo = {};

        if (type === "color") {
          estilo.backgroundColor = opcao;
        }

        if (shape === "square") {
          estilo.borderRadius = radius;
        }

        const classes = ["opcao", shape === "circle" ? "circulo" : "quadrado"];

        if (selecionada === opcao) {
          classes.push("selecionada");
        }

        return (
          <button
            key={opcao}
            type="button"
            className={classes.join(" ")}
            style={estilo}
            onClick={() => setSelecionada(opcao)}
            aria-label={opcao}
          >
            {type === "text" ? opcao : ""}
          </button>
        );
      })}
    </div>
  );
}

export default ProductOptions;
