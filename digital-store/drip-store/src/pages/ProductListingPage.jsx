import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "./Layout";
import Section from "../components/Section";
import ProductListing from "../components/ProductListing";
import FilterGroup from "../components/FilterGroup";
import produtos from "../data/products";
import "./styles/ProductListingPage.css";

const filtrosVazios = { brand: [], category: [], gender: [], state: [] };

function tirarAcentos(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function ProductListingPage() {
  const [parametros] = useSearchParams();
  const [ordem, setOrdem] = useState("");
  const [filtros, setFiltros] = useState(filtrosVazios);

  const busca = parametros.get("filter") || "";

  function mudarFiltro(nome, valor, tipo) {
    setFiltros((atual) => {
      if (tipo === "radio") {
        return { ...atual, [nome]: [valor] };
      }

      const jaMarcado = atual[nome].includes(valor);
      const novaLista = jaMarcado
        ? atual[nome].filter((item) => item !== valor)
        : [...atual[nome], valor];

      return { ...atual, [nome]: novaLista };
    });
  }

  let lista = produtos.filter((produto) => {
    const nomeBate = tirarAcentos(produto.name).includes(tirarAcentos(busca));
    const marcaBate = !filtros.brand.length || filtros.brand.includes(produto.brand);
    const categoriaBate = !filtros.category.length || filtros.category.includes(produto.category);
    const generoBate = !filtros.gender.length || filtros.gender.includes(produto.gender);
    const estadoBate = !filtros.state.length || filtros.state.includes(produto.state);

    return nomeBate && marcaBate && categoriaBate && generoBate && estadoBate;
  });

  if (ordem) {
    lista = [...lista].sort((a, b) => {
      const precoA = a.priceDiscount || a.price;
      const precoB = b.priceDiscount || b.price;
      return ordem === "menor" ? precoA - precoB : precoB - precoA;
    });
  }

  const titulo = busca
    ? `Resultados para "${busca}" - ${lista.length} produtos`
    : `Todos os produtos - ${lista.length} produtos`;

  return (
    <Layout>
      <div className="container pagina-listagem">
        <aside className="lateral">
          <div className="ordenar">
            <label htmlFor="ordenar">Ordenar por</label>
            <select
              id="ordenar"
              value={ordem}
              onChange={(evento) => setOrdem(evento.target.value)}
            >
              <option value="">Mais relevantes</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </div>

          <div className="filtros">
            <h2 className="filtros-titulo">Filtrar por</h2>
            <hr />

            <FilterGroup
              title="Marca"
              inputType="checkbox"
              name="brand"
              selected={filtros.brand}
              onChange={mudarFiltro}
              options={[
                { text: "Adidas" },
                { text: "Levi's" },
                { text: "Nike" },
                { text: "Puma" },
              ]}
            />

            <FilterGroup
              title="Categoria"
              inputType="checkbox"
              name="category"
              selected={filtros.category}
              onChange={mudarFiltro}
              options={[
                { text: "Casual" },
                { text: "Corrida" },
                { text: "Esporte e lazer" },
                { text: "Utilitário" },
              ]}
            />

            <FilterGroup
              title="Gênero"
              inputType="checkbox"
              name="gender"
              selected={filtros.gender}
              onChange={mudarFiltro}
              options={[
                { text: "Masculino" },
                { text: "Feminino" },
                { text: "Unissex" },
              ]}
            />

            <FilterGroup
              title="Estado"
              inputType="radio"
              name="state"
              selected={filtros.state}
              onChange={mudarFiltro}
              options={[{ text: "Novo" }, { text: "Usado" }]}
            />

            <button
              type="button"
              className="limpar-filtros"
              onClick={() => setFiltros(filtrosVazios)}
            >
              Limpar filtros
            </button>
          </div>
        </aside>

        <div className="resultado">
          <Section title={titulo} titleAlign="left">
            {lista.length > 0 ? (
              <ProductListing products={lista} />
            ) : (
              <p className="sem-resultado">Nenhum produto encontrado.</p>
            )}
          </Section>
        </div>
      </div>
    </Layout>
  );
}

export default ProductListingPage;
