from pydantic import BaseModel
from datetime import datetime

#Crea y llama al SP
class TurnoAsignarSP(BaseModel):
    paciente_id: int
    profesional_id: int
    fecha_hora: datetime #Vuelve el string del frontend a datetime

#Modificacion del estado del turno
class TurnoEstadoUpdate(BaseModel):
    new_estado: str

#Devuelve un turno
class Turno(BaseModel):
    id: int
    paciente_id: int
    profesional_id: int
    fecha_hora: datetime
    estado: str #'Pendiente', 'Confirmado', 'Cancelado', 'Realizado'

    class Config:
        from_attributes = True
