from fastapi import FastAPI
from fastapi.responses import FileResponse
from pathlib import Path

# Instancia de la aplicación backend
app = FastAPI()

# Localizamos los archivos relativos a main.py
BASE_DIR = Path(__file__).resolve().parent

# Lista de diccionarios en memoria; todavía no hay base de datos
libros = [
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
]

# El decorador relaciona GET /libros con esta función
@app.get("/libros")
def obtener_libros():
    return libros  # FastAPI serializa la lista como JSON

# Servimos el frontend desde el mismo origen que la API.

@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "index.html")

@app.get("/styles.css")
def estilos():
    return FileResponse(BASE_DIR / "styles.css", media_type="text/css")

@app.get("/script.js")
def javascript():
    return FileResponse(BASE_DIR / "script.js", media_type="application/javascript")

@app.get("/gay")
def javascript():
    return "Josue cabro"