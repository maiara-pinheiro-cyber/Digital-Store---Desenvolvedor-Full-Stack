import { Link, useParams } from "react-router-dom";
import Layout from "./Layout";
import Gallery from "../components/Gallery";
import BuyBox from "../components/BuyBox";
import ProductOptions from "../components/ProductOptions";
import Section from "../components/Section";
import ProductListing from "../components/ProductListing";
import produtos from "../data/products";
import "./styles/ProductViewPage.css";

function ProductViewPage() {
  const { id } = useParams();
  const produto = produtos.find((item) => String(item.id) === id);

  if (!produto) {
    return (
      <Layout>
        <div className="container produto-nao-encontrado">
          <h1>Produto não encontrado</h1>
          <Link to="/products">Voltar para os produtos</Link>
        </div>
      </Layout>
    );
  }

  const recomendados = produtos
    .filter((item) => item.id !== produto.id)
    .slice(0, 4);

  return (
    <Layout>
      <div className="container pagina-produto">
        <p className="caminho">
          <Link to="/">Home</Link> / <Link to="/products">Produtos</Link> /{" "}
          {produto.category} / {produto.name}
        </p>

        <div className="produto-topo">
          <Gallery
            key={produto.id}
            images={produto.images}
            showThumbs
            width="700px"
            height="570px"
            radius="4px"
          />

          <BuyBox
            name={produto.name}
            reference={`${produto.category} | ${produto.brand} | REF:${produto.reference}`}
            stars={produto.stars}
            rating={produto.rating}
            price={produto.price}
            priceDiscount={produto.priceDiscount}
            description={produto.description}
          >
            <p className="opcao-titulo">Tamanho</p>
            <ProductOptions
              options={produto.sizes}
              shape="square"
              radius="4px"
              type="text"
            />

            <p className="opcao-titulo">Cor</p>
            <ProductOptions options={produto.colors} shape="circle" type="color" />
          </BuyBox>
        </div>

        <Section
          title="Produtos recomendados"
          titleAlign="left"
          link={{ text: "Ver todos", href: "/products" }}
        >
          <ProductListing products={recomendados} />
        </Section>
      </div>
    </Layout>
  );
}

export default ProductViewPage;
