import React, { useState, useEffect } from 'react';
import './Usuarios.css';
import UsuarioModal from './UsuarioModal';

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/usuarios');
      const data = await response.json();
      setUsuarios(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching usuarios:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("¿Estás seguro de que deseas eliminar este usuario?")) return;
    try {
      const res = await fetch(`http://localhost:8080/api/usuarios/${id}`, { method: 'DELETE' });
      if (res.ok) {
        alert('Usuario eliminado con éxito.');
        fetchUsuarios();
      } else {
        const errorMsg = await res.text();
        alert('Error al eliminar: ' + errorMsg);
      }
    } catch (e) {
      console.error("Error deleting usuario:", e);
      alert('Error de conexión con el servidor.');
    }
  };

  const filteredUsuarios = usuarios.filter(u => 
    (u.nombre && u.nombre.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (u.email && u.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="usuarios-container">
      <div className="page-header">
        <h2>Usuarios y Empleados</h2>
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
            <span>+</span> Nuevo Usuario
          </button>
        </div>
      </div>

      <UsuarioModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={fetchUsuarios} 
      />

      <div className="table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Cargando usuarios...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>NOMBRE</th>
                <th>CORREO ELECTRÓNICO</th>
                <th>ROL</th>
                <th>FECHA CREACIÓN</th>
                <th>ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsuarios.length > 0 ? (
                filteredUsuarios.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 500 }}>{u.nombre}</td>
                    <td>{u.email}</td>
                    <td><span className={`rol-badge ${u.rol?.toLowerCase()}`}>{u.rol}</span></td>
                    <td>{new Date(u.fechaCreacion).toLocaleDateString('es-PE')}</td>
                    <td className="actions-cell">
                      <button className="btn-icon">✎</button>
                      <button className="btn-icon" onClick={() => handleDelete(u.id)} style={{ color: 'var(--error)' }}>🗑</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-dim)' }}>
                    No hay usuarios registrados.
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

export default Usuarios;
