from typing import List
from fastapi import APIRouter, Query
from app.schemas.reportes import ReporteTurnosPorProfesional, ReporteTurnoCompleto
import app.services.reportes as service
from pydantic import BaseModel

class ProfesionalSinTurnos(BaseModel):
    nombre: str
    apellido: str
    especialidad: str

router = APIRouter(prefix="/reportes", tags=["Reportes", "Consultas Avanzadas"])

#Turnos por profesional
@router.get("/turnos-por-profesional", response_model=List[ReporteTurnosPorProfesional])
async def report_turnos_por_profesional():
    """Reporte 1: Total de turnos activos por profesional."""
    return await service.get_turnos_count_by_profesional() 

#Profesionales sin turnos
@router.get("/sin-turnos-en-mes", response_model=List[ProfesionalSinTurnos])
async def report_profesionales_sin_turnos(
    #Validamos el mes
    mes: int = Query(..., ge=1, le=12, description="Número del mes (1 a 12)") 
):
    """Reporte 2: Profesionales sin turnos (seleccion el mes)."""
    return await service.get_profesionales_sin_turnos_en_mes(mes)

#Listado de turnos pendientes
@router.get("/pendientes-detallados", response_model=List[ReporteTurnoCompleto])
async def report_turnos_pendientes_detallados():
    """Reporte 3: Listado completo de turnos pendientes."""
    return await service.get_full_pending_turnos()