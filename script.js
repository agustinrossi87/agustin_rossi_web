document.addEventListener("DOMContentLoaded", cargarUsuario);

function cargarUsuario() {
  fetch("https://randomuser.me/api/")
    .then(respuesta => respuesta.json())
    .then(data => mostrarUsuario(data.results[0]))
    .catch(error => console.error("Error:", error));
}

function mostrarUsuario(usuario) {
  document.getElementById("fotoPerfil").src = usuario.picture.large;
  document.getElementById("nombreCompleto").textContent =
    `${usuario.name.first} ${usuario.name.last}`;

  document.getElementById("email").textContent = usuario.email;
  document.getElementById("telefono").textContent = usuario.phone;

  document.getElementById("direccion").textContent =
    `${usuario.location.city}, ${usuario.location.state}, ${usuario.location.country}`;

  document.getElementById("btnExtra").addEventListener("click", function () {
    toggleEdad(usuario.dob.age);
  });
}

function toggleEdad(edad) {
  const parrafoEdad = document.getElementById("edad");
  parrafoEdad.textContent = `Edad: ${edad} años`;
  parrafoEdad.classList.toggle("oculto");
}
