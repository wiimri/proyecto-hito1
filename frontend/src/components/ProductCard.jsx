import { Link } from "react-router-dom";
import ProductPhoto from "./ProductPhoto.jsx";
import { money } from "../utils/format.js";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <ProductPhoto product={product} />
      <div className="body">
        <span className="meta">{product.category} &middot; {product.location}</span>
        <h2>{product.title}</h2>
        <span className="price">{money(product.price)}</span>
        <Link className="button secondary" to={`/publicaciones/${product.id}`}>Ver detalle</Link>
      </div>
    </article>
  );
}
