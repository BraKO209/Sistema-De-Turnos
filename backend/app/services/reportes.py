from app.config.database import db
from typing import List, Dict

#Turnos por profesional
async def get_turnos_count_by_profesional() -> List[Dict]:
    query = """
    SELECT 
        Pr.nombre, 
        Pr.apellido, 
        Pr.especialidad,
        COUNT(T.id) AS total_turnos
    FROM Profesional Pr
    INNER JOIN Turno T ON Pr.id = T.profesional_id
    WHERE T.estado IN ('Pendiente', 'Confirmado')
    GROUP BY Pr.id, Pr.nombre, Pr.apellido, Pr.especialidad
    ORDER BY total_turnos DESC;
    """
    resultados = await db.fetch_all(query=query)
    return [dict(r) for r in resultados]

#profesionales sin turnos
async def get_profesionales_sin_turnos_en_mes(mes_numero: int) -> List[Dict]:    
    #encontramos los ID de los profesionales que SÍ tienen turnos en el mes.
    query = """
    SELECT 
        P.nombre, 
        P.apellido, 
        P.especialidad
    FROM Profesional P
    WHERE P.id NOT IN (
        SELECT T.profesional_id
        FROM Turno T
        WHERE MONTH(T.fecha_hora) = :mes_numero
    )
    ORDER BY P.apellido;
    """

    resultados = await db.fetch_all(query=query, values={"mes_numero": mes_numero})
    return [dict(r) for r in resultados]


#Listado completa de turnos pendientes
async def get_full_pending_turnos() -> List[Dict]:    
    # combinamos las tablas
    query = """
    SELECT 
        T.fecha_hora,
        T.estado,
        CONCAT(Pa.nombre, ' ', Pa.apellido) AS paciente_nombre_completo,
        CONCAT(Pr.nombre, ' ', Pr.apellido) AS profesional_nombre_completo,
        Pr.especialidad
    FROM Turno T
    INNER JOIN Paciente Pa ON T.paciente_id = Pa.id
    INNER JOIN Profesional Pr ON T.profesional_id = Pr.id
    WHERE T.estado = 'Pendiente'
    ORDER BY T.fecha_hora;
    """
    resultados = await db.fetch_all(query=query)
    return [dict(r) for r in resultados]