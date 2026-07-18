import React, { useState, useEffect } from 'react';
import './Inventory.css';
import InventoryModal from './InventoryModal';

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const [invRes, prodRes] = await Promise.all([
        fetch('http://localhost:8081/api/inventario'),
        fetch('http://localhost:8081/api/productos')
      ]);
      const invData = await invRes.json();
      const prodData = await prodRes.json();
      
      const grouped = invData.reduce((acc, item) => {
        const prodId = item.producto.id;
        if (!acc[prodId]) {
          acc[prodId] = {
            ...item.producto,
            totalStock: 0,
            tallas: []
          };
        }
        acc[prodId].tallas.push({
          id: item.talla.id,
          nombre: item.talla.nombre,
          stock: item.stock
        });
        acc[prodId].totalStock += item.stock;
        return acc;
      }, {});

      // Add products that have no inventory records
      prodData.forEach(prod => {
        if (!grouped[prod.id]) {
          grouped[prod.id] = {
            ...prod,
            totalStock: 0,
            tallas: []
          };
        }
      });

      setInventory(Object.values(grouped));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching inventory:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (prodId) => {
    console.log("1. Iniciando eliminación para producto ID:", prodId);
    try {
      console.log("2. Enviando petición DELETE a:", `http://localhost:8081/api/inventario/producto/${prodId}`);
      const res = await fetch(`http://localhost:8081/api/inventario/producto/${prodId}`, { 
        method: 'DELETE'
      });
      
      console.log("3. Respuesta recibida del servidor, status:", res.status);
      
      if (res.ok) {
        console.log("4. Eliminación exitosa en BD");
        alert('Inventario eliminado correctamente.');
        fetchInventory();
      } else {
        const errorMsg = await res.text();
        console.error("4. Error en el servidor:", errorMsg);
        alert('Error al borrar: ' + errorMsg);
      }
    } catch (e) {
      console.error("ERROR CRÍTICO:", e);
      alert('No se pudo conectar con el servidor: ' + e.message);
    }
  };

  const openEditModal = (prod) => {
    setProductToEdit(prod);
    setIsModalOpen(true);
  };

  const filteredInventory = inventory.filter(prod => 
    (prod.codigo && prod.codigo.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (prod.nombre && prod.nombre.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="inventory-container">
      <div className="inventory-header">
        <h2>Control de Inventario</h2>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Buscar código o nombre..." 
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
          <button className="btn-primary" onClick={() => { setProductToEdit(null); setIsModalOpen(true); }}>
            + Entrada masiva de stock
          </button>
        </div>
      </div>

      <InventoryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={fetchInventory} 
        productToEdit={productToEdit}
      />

      <div className="table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Cargando inventario...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>PRODUCTO</th>
                <th>CATEGORÍA</th>
                <th>TALLAS (STOCK)</th>
                <th>TOTAL</th>
                <th>ESTADO</th>
                <th>ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.length > 0 ? (
                filteredInventory.map((prod) => {
                  const isGlobalLow = prod.totalStock <= (prod.stockMinimoGlobal || 5);
                  return (
                    <tr key={prod.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{prod.nombre}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{prod.marca} - {prod.codigo}</div>
                      </td>
                      <td>{prod.categoria?.nombre}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {prod.tallas.sort((a,b) => a.nombre - b.nombre).map(t => (
                            <div key={t.nombre} style={{ 
                              padding: '4px 8px', 
                              backgroundColor: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid var(--border)',
                              borderRadius: '4px',
                              fontSize: '0.85rem'
                            }}>
                              T{t.nombre}: <strong>{t.stock}</strong>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td style={{ fontWeight: 700 }}>{prod.totalStock}</td>
                      <td>
                        <span className={`stock-status ${isGlobalLow ? 'status-low' : 'status-ok'}`}>
                          {isGlobalLow ? 'Stock Crítico' : 'Disponible'}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon" onClick={() => openEditModal(prod)}>✎</button>
                          <button className="btn-icon" onClick={() => handleDelete(prod.id)} style={{ color: 'var(--error)' }}>🗑</button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-dim)' }}>
                    No hay registros. Usa "Entrada masiva" para agregar stock.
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

export default Inventory;
