import { Save, Trash2, XCircle } from "lucide-react";

export default function PostForm({
  categories,
  initialValues,
  submitLabel,
  onSubmit,
  onDelete,
  onRemoveImage,
}) {
  return (
    <form className="form-card wide" onSubmit={onSubmit}>
      <label>Titulo<input required name="title" defaultValue={initialValues.title} placeholder="Ej: Silla ergonomica" /></label>
      <label>Descripcion<textarea required name="description" defaultValue={initialValues.description} rows="4" placeholder="Describe estado, medidas y condiciones" /></label>
      <div className="form-row">
        <label>Precio<input required type="number" name="price" min="0" defaultValue={initialValues.price} placeholder="45000" /></label>
        <label>Categoria
          <select required name="category" defaultValue={initialValues.category}>
            {categories.map((category) => <option key={category.id}>{category.name}</option>)}
          </select>
        </label>
      </div>
      <div className="form-row">
        <label>Estado
          <select required name="condition" defaultValue={initialValues.condition}>
            <option>Nuevo</option>
            <option>Usado - excelente</option>
            <option>Usado - bueno</option>
            <option>Usado - regular</option>
          </select>
        </label>
        <label>Comuna<input required name="location" defaultValue={initialValues.location} placeholder="Santiago" /></label>
      </div>
      <label>Subir imagen<input type="file" name="imageFile" accept="image/*" /></label>
      <label>O usar ruta/URL de imagen<input name="imageUrl" defaultValue={initialValues.imageUrl} placeholder="assets/notebook.jpg o https://..." /></label>
      <div className="edit-tools">
        {onRemoveImage && <button className="button secondary" type="button" onClick={onRemoveImage}><XCircle size={17} />Quitar imagen</button>}
        {onDelete && <button className="button danger" type="button" onClick={onDelete}><Trash2 size={17} />Eliminar publicacion</button>}
      </div>
      <button className="button primary" type="submit"><Save size={17} />{submitLabel}</button>
    </form>
  );
}
