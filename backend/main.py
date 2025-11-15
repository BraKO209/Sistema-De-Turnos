from fastapi import FastAPI
from app.config.database import db
from fastapi.middleware.cors import CORSMiddleware
from app.routers import paciente, profesional, turno, reportes

app = FastAPI(
    title="API REST - Sistema de Turnos",
    descripcion="Desarrollamos un backend con FastAPI, AsyncIO y MySQL (database).",
    version="1.0"
)
origins = [
    "http://localhost:5173",    # <--- ASEGÚRATE DE INCLUIR ESTA LÍNEA
    "http://127.0.0.1:5173",    # <--- Y ESTA TAMBIÉN
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

#eventos de conexion
@app.on_event("startup")
async def startup():
    print("Intentado conectar a la base de datos...")
    try:
        await db.connect()
        print("Se establecio la conexion!")
    except Exception as e:
        print(f"ERROR DE CONEXION A LA BASE DE DATOS: {e}")

@app.on_event("shutdown")
async def shutdown():
    await db.disconnect()
    print("Conexion a MySQL cerrada.")

#Rutas de la aplicacoin
app.include_router(paciente.router)
app.include_router(profesional.router)
app.include_router(turno.router)
app.include_router(reportes.router)

@app.get("/")
async def root():
    return {"message": "API REST Sistema de turnos - Lista para usar."}