import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
    return (
    //Creamos un fondo blanco con sombras
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
            <div className="container-fluid">
                <Link className="navbar-brand text-primary fw-bold" to="/">
                    🏥 Sistema de Turnos UTN 
                </Link>
                
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                📅 Turnos
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/pacientes">
                                👤 Pacientes
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/profesionales">
                                🧑‍⚕️ Profesionales
                            </Link>
                        </li>
                        
                        <li className="nav-item">
                            <Link className="nav-link text-success fw-medium" to="/reportes">
                                📊 Reportes
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;