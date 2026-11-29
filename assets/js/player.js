// Agrega aquí tus canciones. Para sumar otra, copia un bloque { ... } y cambia los datos.
const canciones = [
  {
    titulo: "Acid ROMANCE",
    artista: "FIIKRA",
    plataforma: "spotify",
    url: "https://open.spotify.com/embed/track/68SnhWMKT586faV9aaMDuu?autoplay_ok=1",
  },
];


const alturas = { spotify: 352, soundcloud: 166, bandcamp: 120, youtube: 315 };

const contenedor = document.getElementById("lista-canciones");

canciones.forEach((c) => {
  const alto = alturas[c.plataforma] || 152;

  const tarjeta = document.createElement("div");
  tarjeta.className = "tarjeta-cancion";
  tarjeta.style.width = "260px";
  tarjeta.style.height = alto + "px";
  tarjeta.style.overflow = "hidden";

  const iframe = document.createElement("iframe");
  iframe.src = c.url;
  iframe.style.width = "calc(100% + 24px)";
  iframe.style.height = "calc(100% + 24px)";
  iframe.style.margin = "-12px";
  iframe.style.border = "0";
  iframe.loading = "lazy";
  iframe.allow = "encrypted-media; autoplay; clipboard-write";

  tarjeta.append(iframe);
  contenedor.appendChild(tarjeta);
});