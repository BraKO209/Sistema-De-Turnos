from pydantic import BaseModel, EmailStr
from typing import Optional

#Crea o actualiza un paciente
class PacienteIn(BaseModel):
    dni: int
    nombre: str
    apellido: str
    telefono: Optional[str] = None
    email: Optional[EmailStr] = None

#Devuelve un paciente con el ID 
class Paciente(PacienteIn):
    id: int

    class Config:
        from_attributes = True #realiza la conversion automatica de datos a este Schema