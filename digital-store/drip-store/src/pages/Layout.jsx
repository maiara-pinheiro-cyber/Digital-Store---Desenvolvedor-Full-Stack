import Header from "../components/Header";
import Footer from "../components/Footer";

function Layout({ children }) {
  return (
    <div className="layout">
      <Header />
      <main className="layout-conteudo">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
