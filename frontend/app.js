const sessionKey = "mercadoVecinoUser";
const postsKey = "mercadoVecinoPosts";

const defaultProducts = [
  {
    id: 1,
    title: "Bicicleta urbana aro 29",
    description: "Bicicleta en excelente estado, marco liviano, cambios ajustados y lista para uso diario.",
    price: 180000,
    category: "Deportes",
    location: "Providencia",
    condition: "Usado - excelente",
    seller: "Matias Perez",
    photo: "photo-bike",
    imageUrl: "",
  },
  {
    id: 2,
    title: "Notebook Lenovo 14 pulgadas",
    description: "Equipo ideal para estudio y trabajo remoto. Incluye cargador original y bolso.",
    price: 320000,
    category: "Tecnologia",
    location: "Santiago",
    condition: "Usado - bueno",
    seller: "Camila Rojas",
    photo: "photo-laptop",
    imageUrl: "",
  },
  {
    id: 3,
    title: "Silla ergonomica",
    description: "Silla con soporte lumbar, altura regulable y apoyabrazos. Poco uso.",
    price: 45000,
    category: "Hogar",
    location: "Nunoa",
    condition: "Usado - excelente",
    seller: "Daniel Soto",
    photo: "photo-chair",
    imageUrl: "",
  },
  {
    id: 4,
    title: "Sesion fotografia producto",
    description: "Servicio de fotografia para emprendimientos. Entrega 20 imagenes editadas.",
    price: 70000,
    category: "Servicios",
    location: "Las Condes",
    condition: "Nuevo",
    seller: "Valentina Mora",
    photo: "photo-service",
    imageUrl: "",
  },
];

const routes = {
  home: { template: "homeView", private: false },
  register: { template: "registerView", private: false },
  login: { template: "loginView", private: false },
  gallery: { template: "galleryView", private: false },
  detail: { template: "detailView", private: false },
  profile: { template: "profileView", private: true },
  create: { template: "createView", private: true },
  edit: { template: "createView", private: true },
};

const app = document.querySelector("#app");
const sessionActions = document.querySelector("#sessionActions");

function getUser() {
  return JSON.parse(localStorage.getItem(sessionKey) || "null");
}

function setUser(user) {
  localStorage.setItem(sessionKey, JSON.stringify(user));
  renderSession();
}

function logout() {
  localStorage.removeItem(sessionKey);
  location.hash = "#home";
  render();
}

function getProducts() {
  return JSON.parse(localStorage.getItem(postsKey) || "null") || defaultProducts;
}

function saveProducts(products) {
  localStorage.setItem(postsKey, JSON.stringify(products));
}

function currentRoute() {
  const raw = (location.hash || "#home").replace("#", "");
  const [name, id] = raw.split("/");
  return { name: routes[name] ? name : "home", id };
}

function money(value) {
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(value);
}

function renderSession() {
  const user = getUser();
  sessionActions.innerHTML = user
    ? `<span>${user.name}</span><button type="button" id="logoutBtn">Salir</button>`
    : `<a href="#login" data-link>Ingresar</a><a class="button primary small" href="#register" data-link>Registrarse</a>`;
  document.querySelector("#logoutBtn")?.addEventListener("click", logout);
  document.querySelectorAll("[data-private]").forEach((link) => {
    link.style.display = user ? "inline-flex" : "none";
  });
}

function render() {
  const { name, id } = currentRoute();
  const route = routes[name];
  const user = getUser();
  const templateId = route.private && !user ? "blockedView" : route.template;
  app.innerHTML = document.querySelector(`#${templateId}`).innerHTML;
  document.querySelectorAll(".nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${name}`);
  });
  renderSession();

  if (name === "login") bindLogin();
  if (name === "register") bindRegister();
  if (name === "gallery") bindGallery();
  if (name === "detail") renderDetail(Number(id || 1));
  if (name === "profile" && user) renderProfile(user);
  if (name === "create" && user) bindCreate();
  if (name === "edit" && user) bindEdit(Number(id));
}

function bindLogin() {
  document.querySelector("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setUser({ id: 1, name: "Usuario Demo", email });
    location.hash = "#profile";
  });
}

function bindRegister() {
  document.querySelector("#registerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setUser({ id: 2, name: data.name, email: data.email });
    location.hash = "#profile";
  });
}

function bindCreate() {
  const title = document.querySelector(".create-layout h1");
  const helper = document.querySelector(".create-layout .lead");
  title.textContent = "Crear publicacion";
  helper.textContent = "La publicacion requiere titulo, descripcion, precio, categoria, estado, ubicacion e imagen.";

  document.querySelector("#createForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const user = getUser();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const file = form.elements.imageFile.files[0];
    const imageUrl = file ? await fileToDataUrl(file) : data.image || "";
    const products = getProducts();
    const newPost = {
      id: Date.now(),
      title: data.title,
      description: data.description,
      price: Number(data.price),
      category: data.category,
      location: data.location,
      condition: data.condition,
      seller: user?.name || "Usuario Demo",
      photo: "photo-camera",
      imageUrl,
    };
    saveProducts([newPost, ...products]);
    location.hash = "#gallery";
  });
}

function bindEdit(id) {
  const products = getProducts();
  const product = products.find((item) => item.id === id);
  const form = document.querySelector("#createForm");
  const title = document.querySelector(".create-layout h1");
  const helper = document.querySelector(".create-layout .lead");
  const button = form.querySelector("button[type='submit']");

  if (!product) {
    app.innerHTML = `
      <section class="empty-state">
        <h1>Publicacion no encontrada</h1>
        <p>No pudimos encontrar la publicacion que quieres editar.</p>
        <a class="button primary" href="#profile" data-link>Volver a mi perfil</a>
      </section>
    `;
    return;
  }

  title.textContent = "Editar publicacion";
  helper.textContent = "Actualiza los datos, cambia la imagen o elimina la publicacion.";
  button.textContent = "Guardar cambios";
  form.elements.title.value = product.title;
  form.elements.description.value = product.description;
  form.elements.price.value = product.price;
  form.elements.category.value = product.category;
  form.elements.condition.value = product.condition;
  form.elements.location.value = product.location;
  form.elements.image.value = product.imageUrl || "";

  const imageTools = document.createElement("div");
  imageTools.className = "edit-tools";
  imageTools.innerHTML = `
    <button class="button secondary" type="button" id="removeImageBtn">Quitar imagen</button>
    <button class="button danger" type="button" id="deletePostBtn">Eliminar publicacion</button>
  `;
  button.insertAdjacentElement("beforebegin", imageTools);

  document.querySelector("#removeImageBtn").addEventListener("click", () => {
    form.elements.image.value = "";
    form.elements.imageFile.value = "";
    const updatedPost = { ...product, imageUrl: "" };
    saveProducts(products.map((item) => item.id === id ? updatedPost : item));
    alert("Imagen quitada.");
  });

  document.querySelector("#deletePostBtn").addEventListener("click", () => {
    const confirmed = confirm("Seguro que quieres eliminar esta publicacion?");
    if (!confirmed) return;
    saveProducts(products.filter((item) => item.id !== id));
    location.hash = "#profile";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const file = form.elements.imageFile.files[0];
    const imageUrl = file ? await fileToDataUrl(file) : data.image || "";
    const updatedPost = {
      ...product,
      title: data.title,
      description: data.description,
      price: Number(data.price),
      category: data.category,
      location: data.location,
      condition: data.condition,
      imageUrl,
    };
    saveProducts(products.map((item) => item.id === id ? updatedPost : item));
    location.hash = "#profile";
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", reject);
    reader.readAsDataURL(file);
  });
}

function productPhoto(product, extraClass = "") {
  const style = product.imageUrl ? ` style="background-image: url('${product.imageUrl.replaceAll("'", "%27")}')"` : "";
  return `<div class="product-photo ${product.imageUrl ? "" : product.photo} ${extraClass}"${style}></div>`;
}

function renderProductCard(product) {
  return `
    <article class="product-card">
      ${productPhoto(product)}
      <div class="body">
        <span class="meta">${product.category} · ${product.location}</span>
        <h2>${product.title}</h2>
        <span class="price">${money(product.price)}</span>
        <a class="button secondary" href="#detail/${product.id}" data-link>Ver detalle</a>
      </div>
    </article>
  `;
}

function bindGallery() {
  const products = getProducts();
  const grid = document.querySelector("#galleryGrid");
  const search = document.querySelector("#searchInput");
  const category = document.querySelector("#categoryFilter");
  const paint = () => {
    const term = search.value.trim().toLowerCase();
    const selected = category.value;
    const filtered = products.filter((product) => {
      const matchesTerm = product.title.toLowerCase().includes(term) || product.description.toLowerCase().includes(term);
      const matchesCategory = !selected || product.category === selected;
      return matchesTerm && matchesCategory;
    });
    grid.innerHTML = filtered.map(renderProductCard).join("") || `<p>No hay publicaciones para los filtros seleccionados.</p>`;
  };
  search.addEventListener("input", paint);
  category.addEventListener("change", paint);
  paint();
}

function renderDetail(id) {
  const products = getProducts();
  const product = products.find((item) => item.id === id) || products[0];
  document.querySelector("#detailContent").innerHTML = `
    ${productPhoto(product)}
    <article class="detail-panel">
      <span class="tag">${product.category}</span>
      <h1>${product.title}</h1>
      <span class="price">${money(product.price)}</span>
      <p>${product.description}</p>
      <dl>
        <dt>Estado</dt><dd>${product.condition}</dd>
        <dt>Ubicacion</dt><dd>${product.location}</dd>
        <dt>Vendedor</dt><dd>${product.seller}</dd>
      </dl>
      <button class="button primary" type="button">Contactar vendedor</button>
      <a class="button secondary" href="#gallery" data-link>Volver a galeria</a>
    </article>
  `;
}

function renderProfile(user) {
  const products = getProducts();
  document.querySelector("#profileEmail").textContent = user.email;
  document.querySelector("#myPosts").innerHTML = products.map((product) => `
    <article class="post-row">
      <div>
        <strong>${product.title}</strong>
        <p>${product.category} · ${product.location}</p>
      </div>
      <div class="post-actions">
        <span class="price">${money(product.price)}</span>
        <a class="button secondary small" href="#edit/${product.id}" data-link>Editar</a>
        <button class="button danger small" type="button" data-delete-post="${product.id}">Eliminar</button>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("[data-delete-post]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.deletePost);
      const confirmed = confirm("Seguro que quieres eliminar esta publicacion?");
      if (!confirmed) return;
      saveProducts(getProducts().filter((product) => product.id !== id));
      renderProfile(user);
    });
  });
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);
