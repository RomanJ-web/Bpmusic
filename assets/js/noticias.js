const noticias = document.querySelectorAll(".noticia");
let actual = 0;

function mostrar(i) {
  noticias[actual].classList.remove("activa");
  actual = (i + noticias.length) % noticias.length;
  noticias[actual].classList.add("activa");
}

document.getElementById("siguiente").onclick = () => mostrar(actual + 1);
document.getElementById("anterior").onclick = () => mostrar(actual - 1);


setInterval(() => mostrar(actual + 1), 5000);