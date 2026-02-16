document.getElementById("cargar").addEventListener("click", mostrarTitulos);

let indice = 0;
const cantidadPorPagina = 5;
let todosLosTitulos = [];

async function obtenerDatos() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return response.json();
}

async function iniciarApp() {
  const posts = await obtenerDatos();
  todosLosTitulos = posts.map(post => post.title);
  mostrarTitulos(); // muestra los primeros 5
}

function mostrarTitulos() {
  const lista = document.getElementById("lista");

  const titulosAMostrar = todosLosTitulos.slice(indice, indice + cantidadPorPagina);

  titulosAMostrar.forEach(titulo => {
    const li = document.createElement("li");
    li.textContent = titulo;
    lista.appendChild(li);
  });

  indice += cantidadPorPagina;

  if (indice >= todosLosTitulos.length) {
    document.getElementById("cargar").disabled = true;
  }
}

iniciarApp();


