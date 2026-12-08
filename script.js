class Servicio {
  constructor(id, titulo, categoria, descripcion, precioBase, imagen) {
    this.id = id;
    this.titulo = titulo;
    this.categoria = categoria;
    this.descripcion = descripcion;
    this.precioBase = precioBase;
    this.imagen = imagen;
  }

  formatearPrecio() {
    return `$${this.precioBase.toLocaleString("es-CO")} COP`;
  }
}

const catalogoServicios = [
  new Servicio(1, "Desarrollo Web & Portafolios", "programacion", "Sitios web modernos, responsivos y atractivos con HTML5, CSS3 y JavaScript listos en la nube.", 250000, "img/web-portafolio.jpg"),
  new Servicio(2, "Aplicaciones Web Interactivas", "programacion", "Formularios dinámicos, calculadoras de negocio y lógica personalizada en JavaScript.", 480000, "img/app-web.jpg"),
  new Servicio(3, "Mantenimiento Preventivo PC", "mantenimiento", "Limpieza interna profunda, cambio de pasta térmica y control de temperatura del equipo.", 60000, "img/mantenimiento-pc.jpg"),
  new Servicio(4, "Formateo y Optimización", "mantenimiento", "Respaldo de información, instalación limpia del sistema operativo y aceleración.", 95000, "img/formateo-pc.jpg")
];

// Modal de garantía
const btnGarantia = document.getElementById("btnGarantia");
const modalGarantia = document.getElementById("modalGarantia");
const cerrarModal = document.getElementById("cerrarModal");

if (btnGarantia && modalGarantia) {
  btnGarantia.addEventListener("click", () => modalGarantia.showModal());
  cerrarModal.addEventListener("click", () => modalGarantia.close());
}

// Filtro y renderizado en Servicios
const contenedorServicios = document.getElementById("contenedorServicios");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

const renderizarServicios = (filtro = "todos") => {
  if (!contenedorServicios) return;

  const filtrados = filtro === "todos"
    ? catalogoServicios
    : catalogoServicios.filter((item) => item.categoria === filtro);

  contenedorServicios.innerHTML = filtrados.map((servicio) => `
    <article class="tarjeta-servicio tarjeta-limpia">
      <div>
        <img src="${servicio.imagen}" alt="${servicio.titulo}" class="img-tarjeta img-card">
        <span class="insignia">${servicio.categoria}</span>
        <h3>${servicio.titulo}</h3>
        <p>${servicio.descripcion}</p>
      </div>
      <p class="precio-servicio">Desde ${servicio.formatearPrecio()}</p>
    </article>
  `).join("");
};

if (botonesFiltro.length > 0) {
  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");
      renderizarServicios(boton.dataset.categoria);
    });
  });
  renderizarServicios();
}

// Gráfico en Sobre mí
const dibujarGrafico = () => {
  const canvas = document.getElementById("graficoRendimiento");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ec4899";
  ctx.fillRect(55, 70, 60, 55);

  ctx.fillStyle = "#fbbf24";
  ctx.fillRect(185, 25, 60, 100);

  ctx.fillStyle = "#000000";
  ctx.font = "12px sans-serif";
  ctx.fillText("Antes (45s)", 50, 140);
  ctx.fillText("Después (14s)", 178, 140);
};
dibujarGrafico();

// Cotizador en Cotizar
const selectServicio = document.getElementById("tipoServicio");
const inputCantidad = document.getElementById("cantidad");
const outputCotizacion = document.getElementById("resultadoCotizacion");
const formCotizacion = document.getElementById("formCotizacion");
const mensajeConfirmacion = document.getElementById("mensajeConfirmacion");

const actualizarCotizacion = () => {
  if (!selectServicio || !inputCantidad || !outputCotizacion) return;

  const valorUnitario = Number(selectServicio.value) || 0;
  const cantidad = Math.max(1, parseInt(inputCantidad.value, 10) || 1);
  const subtotal = valorUnitario * cantidad;
  const total = cantidad >= 3 ? Math.round(subtotal * 0.9) : subtotal;

  outputCotizacion.textContent =
    `$${total.toLocaleString("es-CO")} COP` + (cantidad >= 3 ? " (10% dto.)" : "");
};

if (selectServicio && inputCantidad) {
  selectServicio.addEventListener("change", actualizarCotizacion);
  inputCantidad.addEventListener("input", actualizarCotizacion);
  actualizarCotizacion();
}

if (formCotizacion) {
  formCotizacion.addEventListener("submit", (evento) => {
    evento.preventDefault();
    try {
      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();

      if (nombre.length < 3 || !correo.includes("@")) {
        throw new Error("Ingresa un nombre válido y un correo electrónico correcto.");
      }

      mensajeConfirmacion.textContent =
        `¡Gracias, ${nombre}! Tu cotización con Alexandra Lima Paz por ${outputCotizacion.textContent} fue enviada.`;
      formCotizacion.reset();
      actualizarCotizacion();
    } catch (error) {
      mensajeConfirmacion.textContent = error.message;
    }
  });
}

// Año automático en el pie de página
const spanAnio = document.getElementById("anioActual");
if (spanAnio) {
  spanAnio.textContent = new Date().getFullYear();
}