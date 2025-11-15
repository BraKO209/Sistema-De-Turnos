import React, { useState, useEffect } from 'react';
import { getAllProfesionales, createProfesional, deleteProfesional } from '../services/profesionalesService';

const ProfesionalesPage = () => {
    const [profesionales, setProfesionales] = useState([]);
    const [formData, setFormData] = useState({ matricula: '', nombre: '', apellido: '', especialidad: '' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    //Cargamos Datos
    const fetchProfesionales = async () => {
        setLoading(true);
        try {
            const data = await getAllProfesionales(); 
            setProfesionales(data);
            setError(null);
        } catch (err) {
            setError(`Error al cargar datos: ${err}`);
            setProfesionales([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfesionales();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createProfesional(formData); // Llama a FastAPI
            setFormData({ matricula: '', nombre: '', apellido: '', especialidad: '' });
            fetchProfesionales();
        } catch (err) {
            setError(`Error al crear profesional: ${err}`);
        }
    };

    // Eliminación
    const handleDelete = async (id) => {
        if (window.confirm(`¿Desea eliminar al profesional con ID ${id}?`)) {
            try {
                await deleteProfesional(id);
                fetchProfesionales(); 
            } catch (err) {
                setError(`Error al eliminar: ${err}`);
            }
        }
    };

    if (loading) return <div className="text-center text-primary mt-5">Cargando profesionales...</div>;

    return (
        <div className="profesionales-page">
            <h2 className="mb-4 text-info">🧑‍⚕️ Gestión de Profesionales</h2>
            
            {/* Creamos el formulario */}
            <div className="card shadow-sm mb-5 p-4">
                <h4 className="card-title text-success">Registrar Nuevo Profesional</h4>
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-md-3"><input type="text" name="matricula" placeholder="Matrícula" required className="form-control" onChange={handleChange} value={formData.matricula} /></div>
                        <div className="col-md-3"><input type="text" name="nombre" placeholder="Nombre" required className="form-control" onChange={handleChange} value={formData.nombre} /></div>
                        <div className="col-md-3"><input type="text" name="apellido" placeholder="Apellido" required className="form-control" onChange={handleChange} value={formData.apellido} /></div>
                        <div className="col-md-3"><input type="text" name="especialidad" placeholder="Especialidad" className="form-control" onChange={handleChange} value={formData.especialidad} /></div>
                        <div className="col-12"><button type="submit" className="btn btn-info">Registrar Profesional</button></div>
                    </div>
                </form>
            </div>
            
            {/* Mostramos los errores */}
            {error && <div className="alert alert-danger" role="alert">{error}</div>}

            {/* Tablas */}
            <h4 className="mb-3 text-secondary">Listado Actual</h4>
            <div className="table-responsive">
                <table className="table table-striped table-hover shadow-sm">
                    <thead className="table-info">
                        <tr><th>ID</th><th>Matrícula</th><th>Nombre Completo</th><th>Especialidad</th><th>Acciones</th></tr>
                    </thead>
                    <tbody>
                        {profesionales.map((p) => (
                            <tr key={p.id}>
                                <td>{p.id}</td>
                                <td>{p.matricula}</td>
                                <td>{p.nombre} {p.apellido}</td>
                                <td>{p.especialidad}</td>
                                <td>
                                    <button 
                                        onClick={() => handleDelete(p.id)} 
                                        className="btn btn-sm btn-outline-danger"
                                    >Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProfesionalesPage;