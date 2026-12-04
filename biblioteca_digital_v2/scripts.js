const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
let libros = [];



function mostrarLibros (lista) {
    
    catalogo.replaceChildren(); // Evita duplicar los artículos.
    lista.forEach( libro => {
        
        const articulo = document.createElement("article");
        const titulo = document.createElement("h3");
        const autor = document.createElement("p");

        titulo.textContent = libro.titulo;
        autor.textContent = libro.autor;

        articulo.append(titulo, autor);
        catalogo.appendChild(articulo);

    });

    /* catalogo.innerHTML = "";
    lista.forEach(libro => {
        catalogo.append (`
        <article>
            <h3>${libro.titulo}</h3>
            <p>${libro.autor}</p>
        </article>
        `);
    }); */
    
    mensaje.textContent = "Libros disponibles: "+lista.length;
}

async function cargarLibros() {
    try {
        
        const respuesta = await fetch("/libros");
        if (!respuesta.ok) {
            console.log("Error al cargar los libros");
            return;
        }
        libros = await respuesta.json();
        filtrarLibros();

    } catch (error) {
        
        mensaje.textContent = "Sin libros";
        console.log(error);
        
    }
    
}

function filtrarLibros() {
    
    const texto = buscador.value.trim().toLowerCase();
    const resultado = libros.filter( function(libro){
        return libro.titulo.toLowerCase().includes(texto);
    });
    mostrarLibros(resultado);
    if (resultado.length === 0) {
        mensaje.textContent = "Sin coincidencias";
    }
}
buscador.addEventListener("input", filtrarLibros);

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;
    mensaje.textContent = `Libro recibido: ${titulo} - ${autor}`;
});

cargarLibros();