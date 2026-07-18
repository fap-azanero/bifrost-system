import React, { useState, useEffect } from 'react';
import './Clientes.css';
import ClienteModal from './ClienteModal';

const Clientes = () => {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/clientes');
      const data = await response.json();
      setClientes(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching clientes:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("¿Estás seguro de que deseas eliminar este cliente?")) return;
    try {
      const res = await fetch(`http://localhost:8081/api/clientes/${id}`, { method: 'DELETE' });
      if (res.ok) {
        alert('Cliente eliminado con éxito.');
        fetchClientes();
      } else {
        const errorMsg = await res.text();
        alert('Error al eliminar: ' + errorMsg);
      }
    } catch (e) {
      console.error("Error deleting cliente:", e);
      alert('Error de conexión con el servidor.');
    }
  };

  const filteredClientes = clientes.filter(c => 
    (c.nombre && c.nombre.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (c.email && c.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="clientes-container">
      <div className="page-header">
        <h2>Clientes</h2>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Buscar por nombre o correo..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '10px 16px',
              backgroundColor: 'var(--bg-input)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              color: 'white',
              width: '250px'
            }}
          />
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <span>+</span> Nuevo Cliente
          </button>
        </div>
      </div>

      <ClienteModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={fetchClientes} 
      />

      <div className="table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Cargando clientes...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>NOMBRE</th>
                <th>TELÉFONO</th>
                <th>CORREO</th>
                <th>TIPO</th>
                <th>ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {filteredClientes.length > 0 ? (
                filteredClientes.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 500 }}>{c.nombre}</td>
                    <td>{c.telefono || '-'}</td>
                    <td>{c.email || '-'}</td>
                    <td><span className={`tipo-badge ${c.tipo.toLowerCase()}`}>{c.tipo}</span></td>
                    <td className="actions-cell">
                      <button className="btn-icon">✎</button>
                      <button className="btn-icon" onClick={() => handleDelete(c.id)} style={{ color: 'var(--error)' }}>🗑</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-dim)' }}>
                    No hay clientes registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Clientes;
