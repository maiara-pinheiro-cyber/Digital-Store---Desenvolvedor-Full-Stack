import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Logo from "../Logo";
import miniCart from "../../assets/mini-cart.svg";
import "./style.css";

function Header() {
  const [busca, setBusca] = useState("");
  const navigate = useNavigate();

  function pesquisar(evento) {
    evento.preventDefault();
    navigate(`/products?filter=${encodeURIComponent(busca.trim())}`);
  }

  function classeLink({ isActive }) {
    return isActive ? "menu-link ativo" : "menu-link";
  }

  return (
    <header className="header">
      <div className="container header-topo">
        <Link to="/" aria-label="Página inicial">
          <Logo />
        </Link>

        <form className="busca" onSubmit={pesquisar}>
          <input
            type="text"
            placeholder="Pesquisar produto..."
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
          />
          <button type="submit" aria-label="Pesquisar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="10.5" cy="10.5" r="6.5" stroke="#8f8f8f" strokeWidth="2" />
              <path d="M15.5 15.5L21 21" stroke="#8f8f8f" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </form>

        <div className="header-acoes">
          <Link to="/cadastro" className="link-cadastro">
            Cadastre-se
          </Link>
          <Link to="/login" className="botao-entrar">
            Entrar
          </Link>
          <img src={miniCart} alt="Carrinho de compras" />
        </div>
      </div>

      <nav className="container menu">
        <NavLink to="/" end className={classeLink}>
          Home
        </NavLink>
        <NavLink to="/products" className={classeLink}>
          Produtos
        </NavLink>
        <NavLink to="/categories" className={classeLink}>
          Categorias
        </NavLink>
        <NavLink to="/orders" className={classeLink}>
          Meus Pedidos
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
