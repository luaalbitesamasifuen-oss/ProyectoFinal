import React from 'react';
import Navbar from './Navbar';
import Inicio from './Inicio';
import Carga from './Carga';
import Pink from './Pink';
import FormularioContacto from './components/FormularioContacto';
import SobreNosotros from './Pages/SobreNosotros';
import DashboardElegante from './Pages/DashboardElegante';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <Inicio />
      <Carga />
      <Pink />
      <FormularioContacto />
      <SobreNosotros />
      <DashboardElegante />
    </>
  );
}

export default App;
