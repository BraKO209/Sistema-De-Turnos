import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import NavBar from './components/NavBar'

import PacientesPage from './pages/PacientesPage'
import ProfesionalesPage from './pages/ProfesionalesPage'
import TurnosPages from './pages/TurnosPage'
import ReportesPage from './pages/ReportesPage'

function App() {
  return (
    <Router>
      <NavBar />
      <div className="container mt-4 p-3">
        <Routes>
          {/* Inicio */}
          <Route path="/" element={<TurnosPages />} />
          <Route path="/pacientes" element={<PacientesPage />} />
          <Route path="/profesionales" element={<ProfesionalesPage />} />
          {/* Reportes */}
          <Route path="/reportes" element={<ReportesPage  />} />
          {/*Errores*/}
          <Route patch="*" element={<h1>404 | Pagina no encontrada</h1>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
