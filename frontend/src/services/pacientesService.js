import turnosApi from '../api/turnosApi';

const PACIENTES_URL = '/pacientes';

//Leemos todos los pacientes
export const getAllPacientes = async () => {
    try {
        const response = await turnosApi.get(PACIENTES_URL);
        return response.data;
    } catch (error) {
        console.error("no se pudo obtener el paciente:", error);
        //Detalle del error
        throw error.response?.data?.detail || "Error desconocido";
    }
};

//Creamos un nuevo paciente
export const createPaciente = async (pacienteData) => {
    try {
        const response = await turnosApi.post(PACIENTES_URL, pacienteData);
        return response.data
    } catch (error) {
        console.error("no se pudo crear el paciente:", error);
        throw error.response?.data?.detail || "Error desconocido al crear.";
    }
};

//Elimina un paciente
export const deletePaciente = async (id) => {
    try {
        await turnosApi.delete(`${PACIENTES_URL}/${id}`);
        return true;
    } catch (error) {
        console.error("Error al eliminar paciente:", error);
        throw error.response?.data?.detail || "Error desconocido al eliminar.";
    }
};