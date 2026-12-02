// Array: colección de objetos que representan libros.
const libros = [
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
];
// Inspeccionamos los datos en F12 Consola.
console.log(libros);

// Seleccionamos los elementos del documento por su ID.
const lista = document.getElementById("listaLibros");
const contador = document.getElementById("contador");


// Recibimos un array; la función no depende de su origen.

function mostrarLibros (libros) {
    lista.replaceChildren(); // Evita duplicar los artículos.
    libros.forEach(function (libro) {
        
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
mostrarLibros (libros);