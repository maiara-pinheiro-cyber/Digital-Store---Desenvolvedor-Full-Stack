import { useState } from "react";
import arrowLeft from "../../assets/arrow-left.svg";
import arrowRight from "../../assets/arrow-right.svg";
import "./style.css";

function Gallery({ images = [], width, height, radius, showThumbs, className = "" }) {
  const [atual, setAtual] = useState(0);
  const ultimo = images.length - 1;

  const estiloGaleria = {
    width: width ? `${parseInt(width)}px` : "100%",
  };

  const estiloSlide = {
    height: height ? `${parseInt(height)}px` : "auto",
    borderRadius: radius,
  };

  return (
    <div className={`galeria ${className}`} style={estiloGaleria}>
      <div className="galeria-slide" style={estiloSlide}>
        <div
          className="galeria-trilho"
          style={{ transform: `translateX(-${atual * 100}%)` }}
        >
          {images.map((imagem, indice) => (
            <img key={indice} src={imagem.src} alt={`Imagem ${indice + 1}`} />
          ))}
        </div>

        <button
          type="button"
          className="galeria-seta esquerda"
          onClick={() => setAtual(atual - 1)}
          disabled={atual === 0}
          aria-label="Imagem anterior"
        >
          <img src={arrowLeft} alt="" />
        </button>

        <button
          type="button"
          className="galeria-seta direita"
          onClick={() => setAtual(atual + 1)}
          disabled={atual === ultimo}
          aria-label="Próxima imagem"
        >
          <img src={arrowRight} alt="" />
        </button>
      </div>

      {showThumbs && (
        <div className="galeria-miniaturas">
          {images.map((imagem, indice) => (
            <button
              key={indice}
              type="button"
              className={
                indice === atual ? "miniatura selecionada" : "miniatura"
              }
              style={{ borderRadius: radius }}
              onClick={() => setAtual(indice)}
              aria-label={`Ver imagem ${indice + 1}`}
            >
              <img src={imagem.src} alt="" style={{ borderRadius: radius }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Gallery;
