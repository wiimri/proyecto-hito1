import ProductCard from "../components/ProductCard.jsx";
import { useMarketplace } from "../context/MarketplaceContext.jsx";

export default function Gallery() {
  const { categories, filters, setFilters, filteredPosts } = useMarketplace();

  const handleChange = (event) => {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Galeria de publicaciones</p>
          <h1>Publicaciones disponibles</h1>
        </div>
        <div className="filters">
          <input name="search" value={filters.search} onChange={handleChange} placeholder="Buscar..." />
          <select name="category" value={filters.category} onChange={handleChange}>
            <option value="">Todas</option>
            {categories.map((category) => <option key={category.id}>{category.name}</option>)}
          </select>
        </div>
      </div>
      <div className="product-grid">
        {filteredPosts.length > 0
          ? filteredPosts.map((product) => <ProductCard key={product.id} product={product} />)
          : <p>No hay publicaciones para los filtros seleccionados.</p>}
      </div>
    </section>
  );
}
