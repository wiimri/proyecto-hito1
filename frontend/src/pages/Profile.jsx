import { Link, useNavigate } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext.jsx";
import { money } from "../utils/format.js";

export default function Profile() {
  const navigate = useNavigate();
  const { user, myPosts, deletePost } = useMarketplace();

  const handleDelete = (id) => {
    const confirmed = confirm("Seguro que quieres eliminar esta publicacion?");
    if (confirmed) deletePost(id);
  };

  return (
    <section className="dashboard">
      <aside className="profile-summary">
        <div className="avatar">MV</div>
        <h1>Mi perfil</h1>
        <p>{user.email}</p>
        <dl>
          <dt>Publicaciones activas</dt><dd>{myPosts.length}</dd>
          <dt>Ventas concretadas</dt><dd>8</dd>
          <dt>Valoracion</dt><dd>4.8/5</dd>
        </dl>
      </aside>
      <section className="content-panel">
        <div className="section-heading">
          <h2>Mis publicaciones</h2>
          <Link className="button primary small" to="/publicar"><PlusCircle size={17} />Nueva</Link>
        </div>
        <div className="post-list">
          {myPosts.map((product) => (
            <article className="post-row" key={product.id}>
              <div>
                <strong>{product.title}</strong>
                <p>{product.category} &middot; {product.location}</p>
              </div>
              <div className="post-actions">
                <span className="price">{money(product.price)}</span>
                <button className="button secondary small" type="button" onClick={() => navigate(`/editar/${product.id}`)}>Editar</button>
                <button className="button danger small" type="button" onClick={() => handleDelete(product.id)}>Eliminar</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
