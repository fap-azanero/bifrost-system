import React, { useState, useEffect } from 'react';
import './Products.css';
import ProductModal from './ProductModal';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/productos');
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:8081/api/productos/${id}`, { method: 'DELETE' });
      if (res.ok) {
        alert('Producto eliminado con éxito.');
        fetchProducts();
      } else {
        const errorMsg = await res.text();
        alert('Error al eliminar: ' + errorMsg);
      }
    } catch (e) {
      console.error("Error deleting product:", e);
      alert('Error de conexión con el servidor.');
    }
  };

  const filteredProducts = products.filter(p => 
    (p.codigo && p.codigo.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (p.nombre && p.nombre.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="products-container">
      <div className="page-header">
        <h2>Productos</h2>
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
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <span>+</span> Nuevo producto
          </button>
        </div>
      </div>

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={fetchProducts} 
      />

      <div className="table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlignment: 'center' }}>Cargando productos...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>CÓDIGO</th>
                <th>PRODUCTO</th>
                <th>MARCA</th>
                <th>PRECIO (S/)</th>
                <th>ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.codigo}</td>
                    <td style={{ fontWeight: 500 }}>{p.nombre}</td>
                    <td>{p.marca}</td>
                    <td className="price-tag">S/ {p.precioVenta.toFixed(2)}</td>
                    <td className="actions-cell">
                      <button className="btn-icon">✎</button>
                      <button className="btn-icon" onClick={() => handleDelete(p.id)} style={{ color: 'var(--error)' }}>🗑</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-dim)' }}>
                    No hay productos registrados.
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

export default Products;
