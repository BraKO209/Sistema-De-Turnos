from app.config.database import db
from datetime import datetime
from app.schemas.turno import TurnoAsignarSP
from fastapi import HTTPException, status
from pymysql.err import OperationalError
from typing import List, Dict

async def get_all_turnos() -> List[Dict]:
    query = "SELECT id, paciente_id, profesional_id, fecha_hora, estado FROM Turno ORDER BY fecha_hora DESC"
    turnos = await db.fetch_all(query=query)
    return [dict(t) for t in turnos]

async def asignar_turno_sp(data: TurnoAsignarSP):
    query = "CALL sp_asignar_turno(:p_paciente_id, :p_profesional_id, :p_fecha_hora)"
    
    values = {
        "p_paciente_id": data.paciente_id, 
        "p_profesional_id": data.profesional_id, 
        "p_fecha_hora": data.fecha_hora
    }
    try:
        await db.execute(query=query, values=values)
        return True
        
    except OperationalError as e:
        if 1644 == e.args[0] and "Error 45000" in e.args[1]:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Conflicto de horario: El profesional ya tiene un turno asignado a esta hora."
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Error inesperado en la base de datos: {e.args[1]}"
            )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error inesperado del servidor: {e}"
        )

async def update_estado(turno_id: int, new_estado: str) -> Dict:
    #Validación
    if new_estado not in ["Pendiente", "Confirmado", "Cancelado", "Realizado"]:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Estado no válido")
    
    query = "UPDATE Turno SET estado = :estado WHERE id = :id"
    values = {"estado": new_estado, "id": turno_id}
    
    result = await db.execute(query=query, values=values)
    if result == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Turno no encontrado")
    #retornamos el turno actualizado
    return {"id": turno_id, "estado": new_estado, "message": "Estado actualizado"}