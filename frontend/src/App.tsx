import React, { useState } from 'react';
import './App.css';
import AddCandidateForm from './components/AddCandidateForm';

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <div>
            <p className="eyebrow">ATS</p>
            <h1>Gestión de candidatos</h1>
            <p className="subtext">Añade candidatos y adjunta su CV.</p>
          </div>
          <button className="primary" onClick={() => setShowForm((prev) => !prev)}>
            {showForm ? 'Ocultar formulario' : 'Añadir Candidato'}
          </button>
        </div>

        {showForm && <AddCandidateForm />}
      </div>
    </div>
  );
}

export default App;
