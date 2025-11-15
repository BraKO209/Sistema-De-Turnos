from pydantic import BaseModel

#Actualiza o crea profesionales
class ProfesionalIn(BaseModel):
    matricula: str
    nombre: str
    apellido: str
    especialidad: str

#Devolucion de profesionales
class Profesional(ProfesionalIn):
    id: int

    class Config:
        from_attributes = True