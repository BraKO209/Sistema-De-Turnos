import turnosApi from '../api/turnosApi'

const PROFESIONALES_URL = '/profesionales'

export const getAllProfesionales = async () => {
    try {
        const response = await turnosApi.get(PROFESIONALES_URL);
        return response.data;
    } catch (error) {
        console.error("Error al obtener profesionales:", error);
        throw error.response?.data?.detail || "Error desconocido al obtener profesionales";
    }
};

//Crea un nuevo profesional
export const createProfesional = async (profesionalData) => {
    try {
        const response = await turnosApi.post(PROFESIONALES_URL, profesionalData);
        return response.data;
    } catch (error) {
        console.error("Error al crear profesional:", error);
        throw error.response?.data?.detail || "Error desconocido al crear.";
    }
};

//Eliminamos un profesional
export const deleteProfesional = async (id) => {
    try {
        await turnosApi.delete(`${PROFESIONALES_URL}/${id}`);
        return true;
    } catch (error) {
        console.error("Error al eliminar profesional:", error);
        throw error.response?.data?.detail || "Error desconocido al eliminar.";
    }
};