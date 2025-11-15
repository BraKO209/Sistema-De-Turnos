from typing import List
from fastapi import APIRouter, status
from app.schemas.paciente import Paciente, PacienteIn
import app.services.paciente as service

router = APIRouter(prefix="/pacientes", tags=["Pacientes"])

#Listado de pacientes
@router.get("/", response_model=List[Paciente])
async def read_pacientes():
    #Llama a la funcion que contiene el SQL
    return await service.get_all_pacientes()

#Lee un paciente
@router.get("/{paciente_id}", response_model=Paciente)
async def read_paciente(paciente_id: int):
    return await service.get_paciente_by_id(paciente_id)

#Crea un paciente nuevo
@router.post("/", response_model=Paciente, status_code=status.HTTP_201_CREATED)
async def create_new_paciente(paciente: PacienteIn):
    return await service.create_paciente(paciente)

#Actualizamos pacientes
@router.put("/{paciente_id}", response_model=Paciente)
async def update_existing_paciente(paciente_id: int, paciente: PacienteIn):
    return await service.update_paciente(paciente_id, paciente)

#Eliminamos pacientes
@router.delete("/{paciente_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_existing_paciente(paciente_id: int):
    return await service.delete_paciente(paciente_id)