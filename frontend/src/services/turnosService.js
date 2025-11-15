import turnosApi from "../api/turnosApi";

const TURNOS_URL = '/turnos';

export const asignarTurno = async (turnoData) => {
    try {
        const response = await turnosApi.post(`${TURNOS_URL}/asignar`, turnoData);
        return response.data;
    } catch (error) {
        console.error("Error al asignar turno:", error);
        const errorMessage = error.response?.data?.detail || "Error desconocido del turno";
        throw errorMessage;
    }
};

export const getAllTurnos = async () => {
    try {
        const response = await turnosApi.get(TURNOS_URL);
        return response.data; // Devuelve la lista completa de turnos
    } catch (error) {
        console.error("Error al obtener el listado de turnos:", error);
        throw error.response?.data?.detail || "Error desconocido al obtener turnos.";
    }
};