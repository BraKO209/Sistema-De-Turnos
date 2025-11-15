from app.config.database import db
from app.schemas.profesional import ProfesionalIn
from fastapi import HTTPException, status
from typing import List, Dict

#Funcion auxiliar
async def get_profesional_by_id(profesional_id: int) -> Dict:
    query = "SELECT id, matricula, nombre, apellido, especialidad FROM Profesional WHERE id = :id"
    profesional = await db.fetch_one(query=query, values={"id": profesional_id})
    if not profesional:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profesional no encontrado")
    return dict(profesional)

#Lista completa de los profesionales
async def get_all_profesionales() -> List[Dict]:
    query = "SELECT id, matricula, nombre, apellido, especialidad FROM Profesional ORDER BY apellido"
    profesionales = await db.fetch_all(query=query)
    return [dict(p) for p in profesionales]

#Crea un nuevo profesional
async def create_profesional(profesional: ProfesionalIn) -> Dict:
    query = """
    INSERT INTO Profesional (matricula, nombre, apellido, especialidad) 
    VALUES (:matricula, :nombre, :apellido, :especialidad)
    """
    values = profesional.model_dump() 
    last_record_id = await db.execute(query=query, values=values)

    return await get_profesional_by_id(last_record_id)

#Actualizamos
async def update_profesional(profesional_id: int, profesional: ProfesionalIn) -> Dict:
    await get_profesional_by_id(profesional_id)
    query = """
    UPDATE Profesional 
    SET matricula = :matricula, nombre = :nombre, apellido = :apellido, especialidad = :especialidad 
    WHERE id = :id
    """
    values = profesional.model_dump()
    values["id"] = profesional_id
    await db.execute(query=query, values=values)
    return await get_profesional_by_id(profesional_id)

#Eliminamos 
async def delete_profesional(profesional_id: int): 
    query = "DELETE FROM Profesional WHERE id = :id"
    values = {"id": profesional_id}
    result = await db.execute(query=query, values=values)
    if result == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No hay profesional para eliminar")
        
    return None
