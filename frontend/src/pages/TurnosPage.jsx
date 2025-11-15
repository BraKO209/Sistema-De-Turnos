import React, { useState, useEffect } from 'react';
import { getAllPacientes } from '../services/pacientesService'; 
import { getAllProfesionales } from '../services/profesionalesService'; 
import { asignarTurno, getAllTurnos } from '../services/turnosService'; 

const TurnosPage = () => {
    const [turnos, setTurnos] = useState([]);
    const [pacientes, setPacientes] = useState([]);
    const [profesionales, setProfesionales] = useState([]);
    const [formData, setFormData] = useState({
        paciente_id: '',
        profesional_id: '',
        fecha_hora: '', // yy-MM-ddThh:mm (datetime)
    });
    const [loading, setLoading] = useState(true);
    // Mostramos la confirmacion o el error
    const [message, setMessage] = useState(null);
    const [isSuccess, setIsSuccess] = useState(false);

    // Carga de paciente, profesional y turnos
    const fetchData = async () => {
        setLoading(true);
        try {
            const [pacientesData, profesionalesData, turnosData] = await Promise.all([
                getAllPacientes(),
                getAllProfesionales(),
                getAllTurnos(), 
            ]);
            setPacientes(pacientesData || []);
            setProfesionales(profesionalesData || []);
            setTurnos(turnosData || []);

            //El primer elemento se selecciona por defecto
            if (pacientesData.length > 0) formData.paciente_id = pacientesData[0].id;
            if (profesionalesData.length > 0) formData.profesional_id = profesionalesData[0].id;

            setMessage(null);
        } catch (err) {
            setMessage(`Error al cargar datos base: ${err}`);
            setIsSuccess(false);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null); //Limpiamos los mensajes

        //La fecha es obligatoria
        if (!formData.fecha_hora) {
            setMessage('Debe seleccionar una fecha y hora para el turno.');
            setIsSuccess(false);
            return;
        }

        //Confirmamos los datos para el SP
        const dataToSend = {
            paciente_id: parseInt(formData.paciente_id),
            profesional_id: parseInt(formData.profesional_id),
            fecha_hora: formData.fecha_hora + ':00', //Añadimos segundos
        };

        try {
            const result = await asignarTurno(dataToSend);
            setMessage(result.message || "Turno asignado exitosamente.");
            setIsSuccess(true);
            
            //añadi una opción de limpiar solo la fecha para conservar el ID
            setFormData(prev => ({ ...prev, fecha_hora: '' }));
            
            fetchData(); //recargar la lista de turnos si es exitoso

        } catch (err) {
            //Si hay error lo traemos desde el SP
            setMessage(`⚠️ Error de Asignación: ${err}`);
            setIsSuccess(false);
        }
    };

    if (loading) return <div className="text-center text-primary mt-5">Cargando datos para asignación...</div>;

    return (
        <div className="turnos-page">
            <h2 className="mb-4 text-primary">🗓️ Módulo de Asignación de Turnos</h2>

            {/* Formulario */}
            <div className="card shadow-lg mb-5 p-4 border-primary">
                <h4 className="card-title text-primary">Asignar Nuevo Turno (Transaccional)</h4>
                
                {/* Mostramos la confirmacion o el error */}
                {message && (
                    <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'} mt-3`} role="alert">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        {/* Selecciona el paciente */}
                        <div className="col-md-6">
                            <label className="form-label">Paciente</label>
                            <select 
                                name="paciente_id" 
                                required 
                                className="form-select" 
                                onChange={handleChange} 
                                value={formData.paciente_id}
                            >
                                <option value="">Seleccione Paciente</option>
                                {pacientes.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.nombre} {p.apellido} (DNI: {p.dni})
                                    </option>
                                ))}
                            </select>
                            {pacientes.length === 0 && <small className="text-danger">No hay pacientes cargados.</small>}
                        </div>

                        {/* Selecciona el Profesional */}
                        <div className="col-md-6">
                            <label className="form-label">Profesional</label>
                            <select 
                                name="profesional_id" 
                                required 
                                className="form-select" 
                                onChange={handleChange} 
                                value={formData.profesional_id}
                            >
                                <option value="">Seleccione Profesional</option>
                                {profesionales.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.nombre} {p.apellido} ({p.especialidad})
                                    </option>
                                ))}
                            </select>
                            {profesionales.length === 0 && <small className="text-danger">No hay profesionales cargados.</small>}
                        </div>

                        {/* Selecciona la Fecha y Hora */}
                        <div className="col-md-12">
                            <label className="form-label">Fecha y Hora del Turno</label>
                            <input 
                                type="datetime-local" 
                                name="fecha_hora" 
                                required 
                                className="form-control" 
                                onChange={handleChange} 
                                value={formData.fecha_hora} 
                            />
                            <small className="form-text text-muted">Asegúrese de que el formato sea yyyy-MM-ddThh:mm</small>
                        </div>

                        {/* Boton de enviar */}
                        <div className="col-12 mt-4">
                            <button 
                                type="submit" 
                                className="btn btn-primary btn-lg"
                                disabled={pacientes.length === 0 || profesionales.length === 0}
                            >
                                Asignar Turno con SP
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            <h4 className="mb-3 text-secondary">Historial de Turnos Agendados</h4>
            <div className="table-responsive">
                {turnos.length > 0 ? (
                    <table className="table table-striped table-hover shadow-sm">
                        <thead className="table-secondary">
                            <tr>
                                <th>ID Turno</th>
                                <th>Fecha y Hora</th>
                                <th>ID Paciente</th>
                                <th>ID Profesional</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Mapeamos los datos del estado 'turnos' */}
                            {turnos.map((t) => (
                                <tr key={t.id}>
                                    <td>{t.id}</td>
                                    {/* Formateamos la fecha a un formato legible */}
                                    <td>{new Date(t.fecha_hora).toLocaleString()}</td>
                                    <td>{t.paciente_id}</td>
                                    <td>{t.profesional_id}</td>
                                    <td>
                                        {/* Estilo con Bootstrap Badges */}
                                        <span className={`badge ${
                                            t.estado === 'Pendiente' ? 'bg-warning text-dark' :
                                            t.estado === 'Confirmado' ? 'bg-success' :
                                            t.estado === 'Cancelado' ? 'bg-danger' : 'bg-secondary'
                                        }`}>
                                            {t.estado}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="alert alert-info text-center mt-4">
                        Aún no hay turnos agendados en el sistema.
                    </div>
                )}
            </div>

        </div>
    );
};

export default TurnosPage;