from typing import List
from fastapi import APIRouter, status
from app.schemas.profesional import Profesional, ProfesionalIn
import app.services.profesional as service

router = APIRouter(prefix="/profesionales", tags=["Profesionales"])

#Listado de profesionales
@router.get("/", response_model=List[Profesional])
async def read_profesionales():
    #Llama a la funcion que contiene el SQL
    return await service.get_all_profesionales()

@router.get("/{profesional_id}", response_model=Profesional)
async def read_profesional(profesional_id: int):
    #Obtenemos al profesional por el ID
    return await service.get_profesional_by_id(profesional_id)

#Crea un paciente nuevo
@router.post("/", response_model=Profesional, status_code=status.HTTP_201_CREATED)
async def create_new_profesional(profesional_data: ProfesionalIn):
    return await service.create_profesional(profesional_data)

#Actualiza al profesional
@router.put("/{profesional_id}", response_model=Profesional)
async def update_existing_profesional(profesional_id: int, profesional: ProfesionalIn):
    return await service.update_profesional(profesional_id, profesional)

#Eliminamos un profesional
@router.delete("/{profesional_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_existing_profesional(profesional_id: int):
    return await service.delete_profesional(profesional_id)