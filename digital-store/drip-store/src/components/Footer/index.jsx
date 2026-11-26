import Logo from "../Logo";
import InfoLinks from "../InfoLinks";
import facebook from "../../assets/facebook.svg";
import instagram from "../../assets/instagram.svg";
import twitter from "../../assets/twitter.svg";
import "./style.css";

const informacoes = [
  { text: "Sobre Drip Store", link: "/about" },
  { text: "Segurança", link: "/security" },
  { text: "Wishlist", link: "/wishlist" },
  { text: "Blog", link: "/blog" },
  { text: "Trabalhe conosco", link: "/jobs" },
  { text: "Meus Pedidos", link: "/orders" },
];

const categorias = [
  { text: "Camisetas", link: "/products" },
  { text: "Calças", link: "/products" },
  { text: "Bonés", link: "/products" },
  { text: "Headphones", link: "/products" },
  { text: "Tênis", link: "/products" },
];

const contato = [
  { text: "Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161" },
  { text: "(85) 3051-3411" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-topo">
        <div className="footer-marca">
          <Logo variant="footer" />
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam.
          </p>
          <div className="footer-redes">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <img src={facebook} alt="Facebook" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <img src={instagram} alt="Instagram" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <img src={twitter} alt="Twitter" />
            </a>
          </div>
        </div>

        <InfoLinks title="Informação" informations={informacoes} />
        <InfoLinks title="Categorias" informations={categorias} />
        <InfoLinks title="Contato" informations={contato} />
      </div>

      <div className="container">
        <hr />
        <p className="footer-copyright">
          © {new Date().getFullYear()} Digital Store
        </p>
      </div>
    </footer>
  );
}

export default Footer;
