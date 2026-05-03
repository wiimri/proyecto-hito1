import { Link } from "react-router-dom";
import { ArrowRight, PlusCircle } from "lucide-react";
import CategoryGrid from "../components/CategoryGrid.jsx";
import ProductPhoto from "../components/ProductPhoto.jsx";
import { useMarketplace } from "../context/MarketplaceContext.jsx";

export default function Home() {
  const { categories, posts } = useMarketplace();
  const featured = posts[0];

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Marketplace local</p>
          <h1>Compra y vende productos de tu comunidad en un solo lugar.</h1>
          <p className="lead">Explora publicaciones, revisa detalles y crea ofertas con fotos, precio, categoria y ubicacion.</p>
          <div className="hero-actions">
            <Link className="button primary" to="/publicaciones">Ver publicaciones <ArrowRight size={18} /></Link>
            <Link className="button secondary" to="/register">Crear cuenta <PlusCircle size={18} /></Link>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Publicacion destacada">
          <span className="tag">Destacado</span>
          <ProductPhoto product={featured} />
          <h2>{featured.title}</h2>
          <p>{featured.category}</p>
        </aside>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Categorias principales</h2>
          <Link to="/publicaciones">Ver todas</Link>
        </div>
        <CategoryGrid categories={categories} />
      </section>
    </>
  );
}
