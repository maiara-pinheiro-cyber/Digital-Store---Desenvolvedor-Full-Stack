import { Link } from "react-router-dom";
import Layout from "./Layout";
import "./styles/NotFoundPage.css";

function NotFoundPage() {
  return (
    <Layout>
      <div className="container nao-encontrada">
        <h1>Página em construção</h1>
        <p>Esta página ainda não está disponível.</p>
        <Link to="/">Voltar para a Home</Link>
      </div>
    </Layout>
  );
}

export default NotFoundPage;
