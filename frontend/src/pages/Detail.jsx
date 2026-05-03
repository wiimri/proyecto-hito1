import { Link, useParams } from "react-router-dom";
import ProductPhoto from "../components/ProductPhoto.jsx";
import { useMarketplace } from "../context/MarketplaceContext.jsx";
import { money } from "../utils/format.js";

export default function Detail() {
  const { id } = useParams();
  const { posts } = useMarketplace();
  const product = posts.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className="empty-state">
        <h1>Publicacion no encontrada</h1>
        <p>La publicacion que buscas no existe o fue eliminada.</p>
        <Link className="button primary" to="/publicaciones">Volver a publicaciones</Link>
      </section>
    );
  }

  return (
    <section className="detail-layout">
      <ProductPhoto product={product} />
      <article className="detail-panel">
        <span className="tag">{product.category}</span>
        <h1>{product.title}</h1>
        <span className="price">{money(product.price)}</span>
        <p>{product.description}</p>
        <dl>
          <dt>Estado</dt><dd>{product.condition}</dd>
          <dt>Ubicacion</dt><dd>{product.location}</dd>
          <dt>Vendedor</dt><dd>{product.seller}</dd>
        </dl>
        <button className="button primary" type="button">Contactar vendedor</button>
        <Link className="button secondary" to="/publicaciones">Volver a galeria</Link>
      </article>
    </section>
  );
}
