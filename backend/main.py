from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="API TiendaSimple - Vazquez")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

productos = [
    {
        "id": 1,
        "nombre": "Cámara Mirrorless Sony A7 III",
        "precio": 1999.99,
        "descripcion": "Cámara Full-Frame de alta resolución y excelente desempeño en condiciones de poca luz."
    },
    {
        "id": 2,
        "nombre": "Lente Viltrox AF 85mm f/2.0 FE",
        "precio": 349.99,
        "descripcion": "Objetivo de distancia focal fija ideal para fotografía de retrato con desenfoque suave."
    },
    {
        "id": 3,
        "nombre": "Flash Speedlite Godox TT350S",
        "precio": 89.99,
        "descripcion": "Flash compacto con emisor de radiofrecuencia integrado TTL para sistemas Sony."
    },
    {
        "id": 4,
        "nombre": "Disparador Inalámbrico Godox XPro-S",
        "precio": 69.99,
        "descripcion": "Transmisor de flash inalámbrico con pantalla LCD para control de grupos y canales."
    },
    {
        "id": 5,
        "nombre": "Drone DJI Mini 4K",
        "precio": 299.99,
        "descripcion": "Drone ultraligero con grabación de video en 4K y gimbal de estabilización en 3 ejes."
    }
]

@app.get("/")
def read_root():
    return {"mensaje": "Backend de TiendaSimple funcionando correctamente"}

@app.get("/api/productos")
def obtener_productos():
    return productos