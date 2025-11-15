from typing import List
from fastapi import APIRouter, status
from app.schemas.turno import Turno, TurnoAsignarSP, TurnoEstadoUpdate
import app.services.turno as service

router = APIRouter(prefix="/turnos", tags=["Turnos"])

#Listado de los turnos
@router.get("/", response_model=List[Turno])
async def list_turnos():
    return await service.get_all_turnos()

@router.post("/asignar", status_code=status.HTTP_201_CREATED)
async def asignar_nuevo_turno(data: TurnoAsignarSP):
    await service.asignar_turno_sp(data)
    return {"message": "Turno asignado correctamente."}

#Actualizamos el estado de un turno
@router.patch("/{turno_id}/estado")
async def update_turno_estado(turno_id: int, update_data: TurnoEstadoUpdate):
    return await service.update_estado(turno_id, update_data.new_estado)