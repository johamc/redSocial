// 1️⃣ Capturamos el formulario y el contenedor donde van las tarjetas
const formulario = document.getElementById("actividadForm");
const listaActividades = document.getElementById("listaActividades");

// 2️⃣ Escuchamos el evento "submit" del formulario
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // ✋ Evita que la página se recargue

  // 3️⃣ Tomamos los valores del formulario
  const titulo = document.getElementById("titulo").value;
  const descripcion = document.getElementById("descripcion").value;
  const imagenArchivo = document.getElementById("imagen").files[0];

  // 🚨 Si no hay imagen, no creamos la tarjeta
  if (!imagenArchivo) return;

  // 4️⃣ Creamos una URL temporal para mostrar la imagen en pantalla
  const imgURL = URL.createObjectURL(imagenArchivo);

  // 5️⃣ Creamos el contenedor (card) en HTML con JS
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("actividad-card");

  // 6️⃣ Insertamos el contenido dentro de la tarjeta
  tarjeta.innerHTML = `
      <img src="${imgURL}" alt="foto de actividad">
      <h3>${titulo}</h3>
      <p>${descripcion}</p>
      <button class="btn-like">❤️ <span class="contador">0</span></button>
  `;

  // 7️⃣ Añadimos la tarjeta a la lista
  listaActividades.appendChild(tarjeta);

  // 8️⃣ Agregamos la funcionalidad del botón Like
  const botonLike = tarjeta.querySelector(".btn-like");
  const contador = tarjeta.querySelector(".contador");

  botonLike.addEventListener("click", function () {
    // Convertimos el contador a número y sumamos 1
    contador.textContent = parseInt(contador.textContent) + 1;

    // Cambia el color del corazón a rojo
    botonLike.style.color = "red";
  });

  // 9️⃣ Limpiamos el formulario para crear otra publicación
  formulario.reset();
});