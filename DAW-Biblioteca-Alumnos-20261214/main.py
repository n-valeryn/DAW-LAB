# BIBLIOTECA DIGITAL — Construir el backend desde cero.
# Un servidor: 8001. Sin CORS ni base de datos.

# 01. Importar FastAPI, FileResponse y Path.
# FastAPI: framework. FileResponse: archivos. Path: rutas de archivos.
from fastapi import FastAPI
from fastapi.responses import FileResponse
from pathlib import Path
from pydantic import BaseModel, Field

# 02. Definir base con Path(__file__).resolve().parent.
BASE_DIR = Path(__file__).resolve().parent

# 03. Crear la aplicación llamada app con FastAPI().
app = FastAPI()


# 04. Crear la clase Libro después de app (al llegar al POST dinámico).
# Importar BaseModel desde pydantic en el paso 01 cuando corresponda.
# Atributos: id, titulo, autor, todos str y en minúsculas.
# Después añadir Field a la importación y min_length=1 a cada campo.
# En el primer ensayo (POST fijo) no crear aún la clase.
class Libro(BaseModel):
    id: str
    titulo: str
    autor: str


# 05. Lista de libros ya preparada. No cambiar las claves ni los valores.
libros = [
    {"id": "1", "Titulo": "titulo1", "Autor": "Autor1"},
    {"id": "2", "Titulo": "titulo2", "Autor": "Autor2"},
    {"id": "3", "Titulo": "titulo3", "Autor": "Autor3"}
]


# 06. GET /libros: definir obtener_libros sin parámetros.
# Devuelve un diccionario con clave "Libros" y valor libros.
# Prueba: http://127.0.0.1:8001/libros
@app.get("/libros")
def obtener_libros():
    return {"Libros": libros}


# 07. POST /libros: definir registrar_libro.
# Primero sin parámetros: append de un diccionario con id "4",
# Titulo "titulo4", Autor "Autor4". Devolver {"Libros": libros}.
@app.post("/libros")
#def registrar_libro():
#    libros.append({"id": "4", "Titulo": "titulo4", "Autor": "Autor4"})
#    return {"Libros": libros}
def registrar_libro(nuevo_libro: Libro):
    if nuevo_libro.id.strip() == "":
        return {"Mensaje": "El id no puede estar vacío"}
    if nuevo_libro.titulo.strip() == "":
        return {"Mensaje": "El título no puede estar vacío"}
    if nuevo_libro.autor.strip() == "":
        return {"Mensaje": "El autor no puede estar vacío"}
    for libro in libros:
        if nuevo_libro.id == libro["id"]:
            return {"Mensaje": "Ya existe un libro con esa id"}

    libros.append({"id": nuevo_libro.id, "Titulo": nuevo_libro.titulo, "Autor": nuevo_libro.autor})
    return {"Libros": libros}

# Probar en /docs: Try it out > Execute dos veces. Observar duplicados.
# Después sustituir el POST fijo (NO crear otro POST con la misma ruta).
# Recibir nuevo_libro: Libro; usar sus atributos en el append:
# claves "id", "Titulo", "Autor" y atributos id, titulo, autor.
# Validaciones ANTES de append:
# - Comprobar id, titulo y autor con strip() == "" (fuera del for).
#   Si alguno está vacío, devolver un diccionario con clave "mensaje".
# - for libro in libros: comparar libro["id"] con nuevo_libro.id.
#   Si existe, devolver un diccionario con clave "mensaje".
# - Si no hay errores, añadir el diccionario y devolver {"Libros": libros}.
# Probar en /docs antes de conectar JavaScript.
# Los mensajes manuales tienen HTTP 200; Field y campos ausentes, HTTP 422.


# 08. GET /: definir inicio y devolver index.html con FileResponse(base / ...).
@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "index.html")

# 09. GET /styles.css: definir estilos y devolver styles.css.
@app.get("/styles.css")
def estilos():
    return FileResponse(BASE_DIR / "styles.css")

# 10. GET /script.js: definir javascript y devolver script.js.
@app.get("/script.js")
def javascript():
    return FileResponse(BASE_DIR / "script.js")

# Los tres archivos están en la misma carpeta que main.py.
# Abrir http://127.0.0.1:8001/ y probar catálogo y búsqueda.
# Después completar únicamente el submit de script.js.
