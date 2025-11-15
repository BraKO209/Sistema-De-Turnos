import turnosApi from "../api/turnosApi";

const REPORTES_URL = '/reportes';

export const getTurnosPorProfesional = async () => {
    try {
        const response = await turnosApi.get(`${REPORTES_URL}/turnos-por-profesional`);
        return response.data;
    } catch (error) {
        console.error("Error de reporte 1:", error);
        throw error.response?.data?.detail || "Error el obtener los turnos por profesional";
    }
};

export const getProfesionalesSinTurnos = async (mesNumero) => {
    try {
        const response = await turnosApi.get(`${REPORTES_URL}/sin-turnos-en-mes?mes=${mesNumero}`);
        return response.data;
    } catch (error) {
        console.error("Error de reporte 2:", error);
        throw error.response?.data?.detail || "Error el obtener los profesionales sin turnos";
    }
};

export const getTurnosPendientes = async () => {
    try {
        const response = await turnosApi.get(`${REPORTES_URL}/pendientes-detallados`);
        return response.data;
    } catch (error) {
        console.error("Error de reporte 3:", error);
        throw error.response?.data?.detail || "Error el obtener listado";
    }
};