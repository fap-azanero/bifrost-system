import React, { useState } from 'react';
import './Settings.css';

const Settings = () => {
  const [formData, setFormData] = useState({
    nombreEmpresa: 'BIFROST COMPANY E.I.R.L.',
    ruc: '20601234567',
    direccion: 'Av. Las Palmeras 123, Lima',
    telefono: '987654321',
    email: 'contacto@bifrost.com',
    moneda: 'PEN',
    impuesto: '18'
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí en un futuro se enviará al backend
    localStorage.setItem('bifrost_settings', JSON.stringify(formData));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="settings-container">
      <div className="page-header">
        <h2>Configuración del Sistema</h2>
        <p className="helper-text">Gestiona los datos de tu empresa y preferencias generales.</p>
      </div>

      <div className="settings-grid">
        <div className="settings-card">
          <h3>Información de la Empresa</h3>
          <form onSubmit={handleSubmit} className="settings-form">
            <div className="form-group">
              <label>Nombre de la Empresa o Razón Social</label>
              <input 
                type="text" 
                name="nombreEmpresa" 
                value={formData.nombreEmpresa} 
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>RUC / NIT</label>
                <input 
                  type="text" 
                  name="ruc" 
                  value={formData.ruc} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Teléfono de Contacto</label>
                <input 
                  type="text" 
                  name="telefono" 
                  value={formData.telefono} 
                  onChange={handleChange} 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Dirección Principal</label>
              <input 
                type="text" 
                name="direccion" 
                value={formData.direccion} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-group">
              <label>Correo Electrónico de Contacto</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
              />
            </div>

            <h3 style={{ marginTop: '30px' }}>Preferencias de Facturación</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Moneda Base</label>
                <select name="moneda" value={formData.moneda} onChange={handleChange}>
                  <option value="PEN">Soles (PEN - S/)</option>
                  <option value="USD">Dólares (USD - $)</option>
                  <option value="EUR">Euros (EUR - €)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Impuesto Predeterminado (%)</label>
                <input 
                  type="number" 
                  name="impuesto" 
                  value={formData.impuesto} 
                  onChange={handleChange} 
                />
              </div>
            </div>

            <div className="settings-actions">
              {isSaved && <span className="success-msg">✅ Cambios guardados correctamente</span>}
              <button type="submit" className="btn-primary">Guardar Configuración</button>
            </div>
          </form>
        </div>

        <div className="settings-sidebar">
          <div className="settings-card">
            <h3>Apariencia</h3>
            <div className="appearance-options">
              <div className="theme-toggle">
                <span>Modo Oscuro</span>
                <div className="toggle-switch active"></div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '10px' }}>
                Bifrost System está diseñado nativamente en Modo Oscuro para mayor confort visual.
              </p>
            </div>
          </div>
          
          <div className="settings-card" style={{ marginTop: '20px' }}>
            <h3>Acerca del Sistema</h3>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: '1.6' }}>
              <p><strong>Versión:</strong> 1.0.0 (BETA)</p>
              <p><strong>Desarrollado para:</strong> Bifrost Company E.I.R.L.</p>
              <p><strong>Licencia:</strong> Privada</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
