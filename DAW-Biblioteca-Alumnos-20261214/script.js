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
        
        // 02. Crear un botón llamado botonEliminar del mismo modo.
        //Asignar type "button" y el texto "Eliminar"..
        //const botonEliminar document.createElement("button");
        //botonEliminar.type "button";
        //botonEliminar.textContent "Eliminar";
        // 13.1. EVENTO CLICK botón Eliminar.
        
        // AVISO: primero escribe la función del punto 14 al final del archivo.
        // Vuelve aquí para escuchar el click con addEventListener.
        // Llama a eliminarlibro(libro.id).
        // Escribir aqui el evento click.
        // 03. Añadir ambos botones al articulo, después de título y autor.
        //Recuerda articulo.append(...)
        //articulo.append(botonEditar, botonEliminar);
        //lista.appendChild(articulo);

        // Creo el <div class="botones"> para poner los botones de Editar y Eliminar
        const botones = document.createElement("div");
        botones.classList.add("botones");

        const botonEditar = document.createElement("button");
        botonEditar.id = "botonEditar";
        botonEditar.textContent = "Editar";
        // la funcion se realiza al hacer click en el boton
        botonEditar.addEventListener("click", function() {modificarlibro(libro, articulo)}); 

        const botonEliminar = document.createElement("button");
        botonEliminar.id = "botonEliminar";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", function() {eliminarlibro(libro.id)});

        botones.append(botonEditar, botonEliminar);
        articulo.append(botones);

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


//14. DELETE Función eliminarlibro(id).I
// AVISO: al terminar, vuelve al punto 13.1, dentro de mostrarLibros(),
// justo debajo de botonEliminar.textContent. Conecta el click del botón.
// No escribas addEventListener aqui. Prueba Eliminar antes de pasar al punto 15.
// 14.1. Pedir confirmación con confirm(). Si cancela, return.
// 14.2. Crear const respuesta con await fetch("/libros/" encodeURIComponent(id),...).
//       method: "DELETE", Sin headers ni body: solo se envía el ID en la ruta.
// 14.3. const datos await respuesta.json().
// 14.4. Comprobar respuesta.nk y datos mensaje, con alert y return.
//
//14.5. Actualizar libros datos. Libros, limpiar buscador y mostrarLibros (libros).
// Escribir aquí la función eliminarlibro.
async function eliminarlibro(id) {
    console.log("Eliminando libro...");

    // confirmacion para eliminar
    if (!confirm("¿Seguro que quieres eliminar el libro?")){return;}

    // metodo delete para borrar el registro
    const respuesta = await fetch("/libros/" +encodeURIComponent(id),{
        method: "DELETE"
    });
    const datos = await respuesta.json();

    if (!respuesta.ok){
        alert("Error eliminando libro");
        return;
    }
    if(datos.mensaje){
        alert(datos.mensaje);
        return;
    }

    libros = datos.Libros;
    buscador.value = "";
    mostrarLibros(libros);
}

//15. PUT Función modificarlibro(libro).
// AVISO: al terminar, vuelve al punto 13.2, dentro de mostrarlibros(),
// justo dehajo de botonEditar,textContent. Conecta el click del botón.
// No escribas addEventListener aqui. Respeta la m minúscula de modificarlibro.
// 15.1. const id libro. id. No pedir un nuevo ID.
// 15.2. Pedir titulo con prompt("Nuevo título", libro. Titulo)..
//Si titulo null, return (el usuario pulso Cancelar).
//11 Pedir autor con prompt("Nuevo autor", libro.Autor).
//11 Si autor null, return.
// 15.3. Crear el objeto nuevo libro con id, titulo y autor (minúsculas).
//15.4. Enviar fetch a "/libros/" encodeURIComponent(id), method: "PUT".
// headers y body exactamente como en POST.
// 15.5. Recibir datos, comprobar los dos errores y actualizar catálogo.
// Escribir aquí la función modificarLibro.


// EDITAR datos de un libro registrado
async function modificarlibro(libro, articulo) {
    console.log("Editando libro...");

    // si el editor ya esta abierto, no abrir otro
    if (articulo.querySelector(".form_editar")){
        return;
    }

    // creo el <form>
    const form_editar = document.createElement("form");
    form_editar.classList.add("form_editar");

    const titulo_input = document.createElement("input"); // CREO el input
    titulo_input.placeholder = "Ingresa el nuevo título..."; // PLACEHOLDER
    //titulo_input.value = libro.Titulo;
    
    const autor_input = document.createElement("input");
    autor_input.placeholder = "Ingresa el nuevo autor...";
    //autor_input.value = libro.Autor;
    
    const btn_submit_editar = document.createElement("button");
    btn_submit_editar.type = "submit";
    btn_submit_editar.textContent = "Guardar";
    btn_submit_editar.id = "btn-submit";

    const btn_cancelar = document.createElement("button");
    btn_cancelar.type = "button";
    btn_cancelar.textContent = "Cancelar";
    btn_cancelar.id = "btn_cancelar";

    form_editar.append(titulo_input, autor_input, btn_submit_editar, btn_cancelar);
    articulo.append(form_editar); // pongo el formulario dentro de la tarjeta

    btn_cancelar.addEventListener("click", function() {
        form_editar.remove();
    })

    // EL PUT SE REALIZA CON EL SUBMIT del form, NO AL ABRIR EL EDITOR
    form_editar.addEventListener("submit", async function (evento) {

        evento.preventDefault();

        const libro_modificado = {
            id: libro.id,
            titulo: titulo_input.value, // OBTENGO el valor del input
            autor: autor_input.value
        }
        
        
        const respuesta = await fetch("/libros/" +encodeURIComponent(libro.id), {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(libro_modificado)
        });
        const datos = await respuesta.json();
        
        if (!respuesta.ok){
            alert("Error al editar el libro");
            return;
        }
        if (datos.mensaje){
            alert(datos.mensaje);
            return;
        }
        
        libros = datos.Libros;
        buscador.value = "";
        mostrarLibros(libros);
        
    });    
}