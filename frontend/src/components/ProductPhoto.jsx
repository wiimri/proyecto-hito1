export default function ProductPhoto({ product, className = "" }) {
  const style = product.imageUrl ? { backgroundImage: `url("${product.imageUrl}")` } : undefined;
  return (
    <div
      className={`product-photo ${product.imageUrl ? "" : product.photo} ${className}`}
      style={style}
      role="img"
      aria-label={product.title}
    />
  );
}
