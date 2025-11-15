import React, { useState, useEffect } from 'react';
import { getAllPacientes, createPaciente, deletePaciente } from '../services/pacientesService';
//Cargamos los datos de la pagina
const PacientesPage = () => {
    const [pacientes, setPacientes] = useState([]);
    const [formData, setFormData] = useState({ dni: '', nombre: '', apellido: '', telefono: '', email: ''});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPacientes = async () => {
        setLoading(true);
        try {
            const pacientesData = await getAllPacientes(); 
            
            //Actualizamos el estado
            setPacientes(pacientesData); 
            
            setError(null);
        } catch (err) {
            setError("Los datos desde la api no se cargaron correctamente.");
            setPacientes([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPacientes();
    }, []);

    //Manejamos el formulario
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const dataToSend = { ...formData, dni: parseInt(formData.dni, 10) };

            await createPaciente(dataToSend);
            //Limpiamos el formulario
            setFormData({ dni: '', nombre: '', apellido: '', telefono: '', email: ''}); 
            //Recargamos la lista
            fetchPacientes();
        } catch {
            //mostramos el error
            setError(`Error al crear: ${err}`)
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm(`¿Seguro que desea eliminar al paciente con ID ${id}?`)) {
            try {
                await deletePaciente(id);
                fetchPacientes(); 
            } catch (err) {
                setError(`Error al eliminar: ${err}`);
            }
        }
    };

    if (loading) return <div className="text-center text-primery mt-5">Los datos estan siendo cargados..</div>
    
    return (
        <div className="pacientes-page">
            <h2 className="mb-4 text-primary">👤 Gestión de Pacientes</h2>

            {/* Creamos el formulario con style incluido */}
            <div className="card shadow-sm mb-5 p-4">
                <h4 className="card-title text-success">Registrar Nuevo Paciente</h4>
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-md-3"><input type="number" name="dni" placeholder="DNI" required className="form-control" onChange={handleChange} value={formData.dni} /></div>
                        <div className="col-md-3"><input type="text" name="nombre" placeholder="Nombre" required className="form-control" onChange={handleChange} value={formData.nombre} /></div>
                        <div className="col-md-3"><input type="text" name="apellido" placeholder="Apellido" required className="form-control" onChange={handleChange} value={formData.apellido} /></div>
                        <div className="col-md-3"><input type="number" name="telefono" placeholder="telefono" required className="form-control" onChange={handleChange} value={formData.telefono} /></div>                        
                        <div className="col-md-3"><input type="email" name="email" placeholder="Email" className="form-control" onChange={handleChange} value={formData.email} /></div>
                        <div className="col-12"><button type="submit" className="btn btn-primary">Registrar</button></div>
                    </div>
                </form>
            </div>

            {/* Mensaje con errores */}
            {error && <div className="alert alert-danger" role="alert">{error}</div>}

            {/* Usamos boostrap para el estilo de la tabla */}
            <h4 className="mb-3 text-secondary">Listado Actual</h4>
            <div className="table-responsive">
                <table className="table table-striped table-hover shadow-sm">
                    <thead className="table-primary">
                        <tr><th>ID</th><th>DNI</th><th>Nombre Completo</th><th>Teléfono</th><th>Email</th><th>Acciones</th></tr>
                    </thead>
                    <tbody>
                        {pacientes.map((p) => (
                            <tr key={p.id}>
                                <td>{p.id}</td>
                                <td>{p.dni}</td>
                                <td>{p.nombre} {p.apellido}</td>
                                <th>{p.telefono}</th>
                                <td>{p.email}</td>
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

export default PacientesPage;