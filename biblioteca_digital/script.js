// Array: colección de objetos que representan libros.
/* const libros = [
{
"id": 1,
"titulo": "Fundamentos de programación",
"descripcion": "Introducción a la programación."
},
{
"id": 2,
"titulo": "Aprendiendo Python",
"descripcion": "Fundamentos del lenguaje Python."
},
{
"id": 3,
"titulo": "Desarrollo web",
"descripcion": "HTML, CSS y JavaScript."
}
]; */
// Inspeccionamos los datos en F12 Consola.
/* console.log(libros); */

// Seleccionamos los elementos del documento por su ID.
const lista = document.getElementById("listaLibros");
const contador = document.getElementById("contador");

const buscar = document.getElementById("buscar");
let catalogo = []; // Conservamos todos los libros recibidos

function filtrarLibros() {
    const texto = buscar.value.trim().toLowerCase();
    const resultados = catalogo.filter( function(libro){
        return libro.titulo.toLowerCase().includes(texto);
    });
    mostrarLibros(resultados);
    if (resultados.length === 0) {
        contador.textContent = "Sin coincidencias";
    }
}

// input se dispara cada vez que cambia el texto.
buscar.addEventListener("input", filtrarLibros);


// Recibimos un array; la función no depende de su origen.

function mostrarLibros (libros) {
    lista.replaceChildren(); // Evita duplicar los artículos.
    libros.forEach( libro => {
        
        // Creamos un nodo HTML por cada objeto.
        const articulo = document.createElement("article");
        articulo.classList.add("libro");

        const titulo = document.createElement("h3");

        const descripcion = document.createElement("p");

        // textContent inserta texto, no código HTML.
        titulo.textContent = libro.titulo;
        descripcion.textContent = libro.descripcion;

        articulo.append(titulo, descripcion);
        lista.appendChild(articulo);

    });
    contador.textContent = "Libros disponibles: " + libros.length; 
}

// Primera prueba usando el array local
/* mostrarLibros (libros); */

// Añadir cargarLibros con async, await, fetch y respuesta.json().
async function cargarLibros() {
    
    // Comprobar respuesta.ok y gestionar errores con try/catch.
    try {

        contador.textContent = "Cargando libros...";
        
        // GET al mismo servidor; no necesitamos configurar CORS
        const respuesta = await fetch("/libros");

        // fetch no lanza error automáticamente ante un 404 o 500
        if (!respuesta.ok) {
            throw new Error("HTTP "+ respuesta.status);
        }

        // Convertimos JSON en datos JavaScript
        /* const libros = await respuesta.json();
        mostrarLibros(libros); */
        catalogo = await respuesta.json();
        filtrarLibros();
        
    } catch (error) {
        contador.textContent = "No se pudieron cargar los libros.";
        console.log(error); // Detalle técnico en la consola.        
    }

}

cargarLibros();