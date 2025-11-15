import React, { useState, useEffect } from 'react';
import { 
    getTurnosPorProfesional, 
    getProfesionalesSinTurnos, 
    getTurnosPendientes 
} from '../services/reportesService';

const ReportesPage = () => {
    const [reporte1, setReporte1] = useState([]);
    const [reporte2, setReporte2] = useState([]);
    const [reporte3, setReporte3] = useState([]);
    const [mesSeleccionado, setMesSeleccionado] = useState(new Date().getMonth() + 1); //Mes actual por defecto
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    //Obtenemos todos los reportes
    const fetchAllReports = async () => {
        setLoading(true);
        setError(null);
        try {
            const [data1, data2, data3] = await Promise.all([
                getTurnosPorProfesional(),
                getProfesionalesSinTurnos(mesSeleccionado),
                getTurnosPendientes(),
            ]);
            setReporte1(data1);
            setReporte2(data2);
            setReporte3(data3);
        } catch (err) {
            setError(`Error al cargar los reportes: ${err}`);
        } finally {
            setLoading(false);
        }
    };

    //Se recargan los reportes cuando selecciono un mes
    useEffect(() => {
        fetchAllReports();
    }, [mesSeleccionado]); 
    
    //Exportación 
    const handleExport = (data, filename) => {
        if (!data || data.length === 0) {
            alert("No hay datos para exportar.");
            return;
        }
        //Exportación a CSV
        const header = Object.keys(data[0]).join(',');
        const rows = data.map(row => Object.values(row).join(','));
        const csvContent = [header, ...rows].join('\n');
        
        //Forzamos la descarga
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `${filename}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            alert(`Reporte "${filename}.csv" generado con éxito.`);
        }
    };

    if (loading) return <div className="text-center text-primary mt-5">Generando consultas avanzadas...</div>;

    return (
        <div className="reportes-page">
            <h2 className="mb-4 text-success">📊 Módulo de Reportes Avanzados</h2>
            
            {error && <div className="alert alert-danger">{error}</div>}

            {/* Turnos por Profesional */}
            <div className="card shadow-sm mb-5 p-4">
                <h4 className="card-title text-success">1. Total de turnos activos por Profesional</h4>
                <p className="text-muted">INNER JOIN + GROUP BY</p>
                <button 
                    className="btn btn-success btn-sm mb-3"
                    onClick={() => handleExport(reporte1, 'turnos_por_profesional')}
                >
                    Exportar a CSV (Cumple requisito)
                </button>
                <div className="table-responsive">
                    <table className="table table-sm table-bordered">
                        <thead className="bg-light">
                            <tr><th>Profesional</th><th>Especialidad</th><th>Total Turnos</th></tr>
                        </thead>
                        <tbody>
                            {reporte1.map((r, index) => (
                                <tr key={index}>
                                    <td>{r.nombre} {r.apellido}</td>
                                    <td>{r.especialidad}</td>
                                    <td>{r.total_turnos}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Profesionales sin Turnos */}
            <div className="card shadow-sm mb-5 p-4">
                <h4 className="card-title text-success">2. Profesionales sin turnos agendados en el mes</h4>
                <p className="text-muted">SUBCONSULTA (NOT IN) para mes {mesSeleccionado}.</p>
                
                <div className="d-flex mb-3 align-items-center">
                    <label className="me-2">Seleccionar Mes:</label>
                    <select 
                        className="form-select form-select-sm w-auto"
                        value={mesSeleccionado} 
                        onChange={(e) => setMesSeleccionado(parseInt(e.target.value))}
                    >
                        {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>Mes {i + 1}</option>
                        ))}
                    </select>
                    <button 
                        className="btn btn-outline-success btn-sm ms-3"
                        onClick={() => handleExport(reporte2, `sin_turnos_mes_${mesSeleccionado}`)}
                    >
                        Exportar CSV
                    </button>
                </div>
                
                <div className="table-responsive">
                    <table className="table table-sm table-bordered">
                        <thead className="bg-light">
                            <tr><th>Profesional</th><th>Especialidad</th></tr>
                        </thead>
                        <tbody>
                            {reporte2.length > 0 ? reporte2.map((r, index) => (
                                <tr key={index}>
                                    <td>{r.nombre} {r.apellido}</td>
                                    <td>{r.especialidad}</td>
                                </tr>
                            )) : <tr><td colSpan="2" className="text-center text-muted">Todos los profesionales tienen turnos este mes.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Turnos Pendientes */}
            <div className="card shadow-sm p-4">
                <h4 className="card-title text-success">3. Lista de turnos pendientes</h4>
                <p className="text-muted">INNER JOIN de Paciente, Profesional y Turno.</p>
                <button 
                    className="btn btn-success btn-sm mb-3"
                    onClick={() => handleExport(reporte3, 'turnos_pendientes_detallados')}
                >
                    Exportar CSV
                </button>
                <div className="table-responsive">
                    <table className="table table-sm table-bordered">
                        <thead className="bg-light">
                            <tr><th>Fecha/Hora</th><th>Paciente</th><th>Profesional</th><th>Especialidad</th></tr>
                        </thead>
                        <tbody>
                            {reporte3.map((r, index) => (
                                <tr key={index}>
                                    <td>{new Date(r.fecha_hora).toLocaleString()}</td>
                                    <td>{r.paciente_nombre_completo}</td>
                                    <td>{r.profesional_nombre_completo}</td>
                                    <td>{r.especialidad}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ReportesPage;