import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PostForm from "../components/PostForm.jsx";
import { useMarketplace } from "../context/MarketplaceContext.jsx";
import { fileToDataUrl } from "../utils/format.js";

const emptyPost = {
  title: "",
  description: "",
  price: "",
  category: "Tecnologia",
  condition: "Usado - bueno",
  location: "",
  imageUrl: "",
};

export default function PostFormPage({ mode }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { categories, posts, createPost, updatePost, deletePost } = useMarketplace();
  const postId = Number(id);
  const currentPost = posts.find((post) => post.id === postId);
  const initialValues = useMemo(() => mode === "edit" && currentPost ? currentPost : emptyPost, [mode, currentPost]);

  if (mode === "edit" && !currentPost) {
    return (
      <section className="empty-state">
        <h1>Publicacion no encontrada</h1>
        <p>No pudimos encontrar la publicacion que quieres editar.</p>
        <Link className="button primary" to="/perfil">Volver a mi perfil</Link>
      </section>
    );
  }

  const buildPayload = async (form) => {
    const data = Object.fromEntries(new FormData(form));
    const file = form.elements.imageFile.files[0];
    return {
      title: data.title,
      description: data.description,
      price: Number(data.price),
      category: data.category,
      condition: data.condition,
      location: data.location,
      imageUrl: file ? await fileToDataUrl(file) : data.imageUrl || "",
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = await buildPayload(event.currentTarget);
    if (mode === "edit") {
      updatePost(postId, payload);
      navigate("/perfil", { replace: true });
      return;
    }
    createPost(payload);
    navigate("/publicaciones", { replace: true });
  };

  const handleDelete = () => {
    const confirmed = confirm("Seguro que quieres eliminar esta publicacion?");
    if (!confirmed) return;
    deletePost(postId);
    navigate("/perfil", { replace: true });
  };

  const handleRemoveImage = () => {
    updatePost(postId, { imageUrl: "" });
    navigate(`/editar/${postId}`, { replace: true });
  };

  return (
    <section className="create-layout">
      <div>
        <p className="eyebrow">Formulario privado</p>
        <h1>{mode === "edit" ? "Editar publicacion" : "Crear publicacion"}</h1>
        <p className="lead">
          {mode === "edit"
            ? "Actualiza los datos, cambia la imagen o elimina la publicacion."
            : "La publicacion requiere titulo, descripcion, precio, categoria, estado, ubicacion e imagen."}
        </p>
      </div>
      <PostForm
        categories={categories}
        initialValues={initialValues}
        submitLabel={mode === "edit" ? "Guardar cambios" : "Publicar"}
        onSubmit={handleSubmit}
        onDelete={mode === "edit" ? handleDelete : undefined}
        onRemoveImage={mode === "edit" ? handleRemoveImage : undefined}
      />
    </section>
  );
}
