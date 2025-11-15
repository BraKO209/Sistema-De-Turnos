from app.config.database import db
from app.schemas.paciente import PacienteIn
from fastapi import HTTPException, status
from typing import List, Dict

async def get_all_pacientes() -> List[Dict]:
    query = "SELECT id, dni, nombre, apellido, telefono, email FROM Paciente ORDER BY apellido"
    pacientes = await db.fetch_all(query=query) #devuelve una lista de Row's
    return [dict(p) for p in pacientes] #volvemos los resultados compatibles con pydantic

#Obtenemos el paciente por ID
async def get_paciente_by_id(paciente_id: int) -> Dict:
    query = "SELECT id, dni, nombre, apellido, telefono, email FROM Paciente WHERE id = :id"
    paciente = await db.fetch_one(query=query, values={"id": paciente_id})
    if not paciente:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Paciente no encontrado")
    return dict(paciente)

#Creamos un nuevo paciente
async def create_paciente(paciente: PacienteIn) -> Dict:
    query = """
    INSERT INTO Paciente (dni, nombre, apellido, telefono, email) 
    VALUES (:dni, :nombre, :apellido, :telefono, :email)
    """
    values = paciente.model_dump() #volvemos el objeto diccionario
    last_record_id = await db.execute(query=query, values=values) #Devuelve el ID insertado

    return await get_paciente_by_id(last_record_id)

#Actualizamos un paciente
async def update_paciente(paciente_id: int, paciente: PacienteIn) -> Dict:
    await get_paciente_by_id(paciente_id)
    query = """
    UPDATE Paciente 
    SET dni = :dni, nombre = :nombre, apellido = :apellido, telefono = :telefono, email = :email 
    WHERE id = :id
    """
    values = paciente.model_dump()
    values["id"] = paciente_id #Añadimos el ID
    await db.execute(query=query, values=values)
    return await get_paciente_by_id(paciente_id)

#Elimina un paciente
async def delete_paciente(paciente_id: int) -> None:
    """
    Elimina un paciente por su ID. 
    """
    # Usamos placeholder con nombre (:id) en la query
    query = "DELETE FROM Paciente WHERE id = :id"
    
    values = {"id": paciente_id} 
    
    result = await db.execute(query=query, values=values)

    #Lanzar 404 si no se eliminó nada
    if result == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Paciente no encontrado para eliminar")
        
    return None

