import Layout from "./Layout";
import Gallery from "../components/Gallery";
import Section from "../components/Section";
import ProductListing from "../components/ProductListing";
import produtos from "../data/products";
import "./styles/HomePage.css";

const slides = [1, 2, 3, 4, 5, 6, 7, 8].map((numero) => ({
  src: `/home-slide-${numero}.jpeg`,
}));

const colecoes = [
  { src: "/collection-1.png", alt: "Coleção 1" },
  { src: "/collection-2.png", alt: "Coleção 2" },
  { src: "/collection-3.png", alt: "Coleção 3" },
];

function HomePage() {
  return (
    <Layout>
      <div className="home-galeria">
        <Gallery images={slides} width="1440" height="681" className="home-slide" />
      </div>

      <div className="container home-conteudo">
        <Section title="Coleções em destaque" titleAlign="center">
          <div className="colecoes">
            {colecoes.map((colecao) => (
              <img key={colecao.src} src={colecao.src} alt={colecao.alt} />
            ))}
          </div>
        </Section>

        <Section title="Produtos em alta" titleAlign="left">
          <ProductListing products={produtos.slice(0, 8)} />
        </Section>
      </div>
    </Layout>
  );
}

export default HomePage;
