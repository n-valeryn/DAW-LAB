// PARTE YA PREPARADA: consultar, mostrar y buscar libros.
const lista = document.getElementById("catalogo");
const contador = document.getElementById("contador");
const buscador = document.getElementById("buscador");
let libros = [];

function mostrarLibros(libros) {
    lista.replaceChildren();
    libros.forEach(function (libro) {
        const articulo = document.createElement("article");
        articulo.classList.add("libro");
        const titulo = document.createElement("h3");
        const descripcion = document.createElement("p");
        titulo.textContent = libro.Titulo;
        descripcion.textContent = libro.Autor;
        articulo.append(titulo, descripcion);
        lista.appendChild(articulo);

        // Creo el <div class="botones"> para poner los botones de Editar y Eliminar
        const botones = document.createElement("div");
        botones.classList.add("botones");

        const btn_editar = document.createElement("button");
        btn_editar.id = "btn_editar";
        btn_editar.textContent = "Editar";

        const btn_eliminar = document.createElement("button");
        btn_eliminar.id = "btn_eliminar";
        btn_eliminar.textContent = "Eliminar";

        botones.append(btn_editar, btn_eliminar);
        articulo.append(botones);


    // EDITAR datos de un libro registrado
    //const btn_editar = document.getElementById("btn_editar");
    btn_editar.addEventListener("click", async function(evento) {
        evento.preventDefault();
        console.log("Editando libro...");

        const form_editar = document.createElement("form");
        const titulo_mod = document.createElement("input");
        titulo_mod.placeholder = "Ingresa el nuevo título...";
        const autor_mod = document.createElement("input");
        autor_mod.placeholder = "Ingresa el nuevo autor...";

        form_editar.append(titulo_mod, autor_mod);

        articulo.append(form_editar);

    /* const nuevo_id = document.getElementById("id").value;
    const nuevo_titulo = document.getElementById("titulo").value;
    const nuevo_autor = document.getElementById("autor").value;

    const nuevo_libro = {
        id: nuevo_id, 
        titulo: nuevo_titulo, 
        autor: nuevo_autor
    }
    const respuesta = await fetch("/libros", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevo_libro)
    });
    const datos = await respuesta.json();
    if (!respuesta.ok){
        alert("Error al añadir libro");
        return;
    }
    if (datos.mensaje){
        alert(datos.mensaje);
        return;
    }
    libros = datos.Libros; // Clave Libros   
    buscador.value = "";
    mostrarLibros(libros);
    formulario.reset(); */
    });


    });
    contador.textContent = "Libros disponibles: " + libros.length;
}

buscador.addEventListener("input", function () {
    const texto = buscador.value.toLowerCase();
    const filtrados = libros.filter(function (libro) {
        return libro.Titulo.toLowerCase().includes(texto) ||
               libro.Autor.toLowerCase().includes(texto);
    });
    mostrarLibros(filtrados);
});

async function cargarLibros() {
    try {
        contador.textContent = "Cargando libros...";
        const respuesta = await fetch("/libros");
        if (!respuesta.ok) {
            throw new Error("HTTP " + respuesta.status);
        }
        const datos = await respuesta.json();
        libros = datos.Libros;
        mostrarLibros(libros);
    } catch (error) {
        contador.textContent = "No se pudieron cargar los libros.";
        console.log(error);
    }
}
cargarLibros();

// ÚNICA PARTE DE JAVASCRIPT QUE VAMOS A COMPLETAR EN CLASE.
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    // 01. Recoger los datos del formulario.
    // Declara tres constantes: id, titulo y autor.
    // IDs del HTML: "id", "titulo", "autor".
    // Recuerda document.getElementById(...) y .value.
    const nuevo_id = document.getElementById("id").value;
    const nuevo_titulo = document.getElementById("titulo").value;
    const nuevo_autor = document.getElementById("autor").value;


    // 02. Agrupar los datos en un objeto JavaScript llamado nuevo_libro.
    // Propiedades: id, titulo, autor (en minúsculas, como la clase Libro).
    // Cada propiedad debe recibir la variable del paso 01, sin comillas.
    const nuevo_libro = {
        id: nuevo_id, 
        titulo: nuevo_titulo, 
        autor: nuevo_autor
    }

    // 03. Realizar el fetch con POST y guardar el resultado en respuesta.
    // Recuerda await y ruta relativa "/libros".
    // Opciones: method "POST", headers con "Content-Type": "application/json",
    // body con JSON.stringify(nuevo_libro).
    const respuesta = await fetch("/libros", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevo_libro)
    });


    // 04. Recibir la respuesta del backend.
    // Declara datos y convierte respuesta a JSON con await y .json().
    // No hagas un segundo fetch.
    const datos = await respuesta.json();

    // 05. Comprobar el resultado y actualizar el catálogo.
    // Si !respuesta.ok, mostrar un mensaje de error con alert y salir (return).
    // Si datos.mensaje existe, mostrarlo con alert y salir (return).
    // Si todo está bien: guardar datos.Libros en la variable global libros,
    // limpiar el buscador y llamar a mostrarLibros(libros).
    // Opcional: limpiar el formulario con formulario.reset().
    if (!respuesta.ok){
        alert("Error al añadir libro");
        return;
    }

    if (datos.mensaje){
        alert(datos.mensaje);
        return;
    }

    libros = datos.Libros; // Clave Libros   

    buscador.value = "";
    mostrarLibros(libros);
    formulario.reset();

});

