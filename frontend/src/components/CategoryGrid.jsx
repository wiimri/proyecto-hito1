export default function CategoryGrid({ categories }) {
  return (
    <div className="category-grid">
      {categories.map((category) => (
        <article key={category.id}>
          <strong>{category.name}</strong>
          <span>{category.description}</span>
        </article>
      ))}
    </div>
  );
}
