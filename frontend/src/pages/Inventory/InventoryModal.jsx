import React, { useState, useEffect } from 'react';
import './InventoryModal.css';

const InventoryModal = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [products, setProducts] = useState([]);
  const [allSizes, setAllSizes] = useState([]);
  const [filteredSizes, setFilteredSizes] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [stockEntries, setStockEntries] = useState({});

  const SIZE_RANGES = {
    'Bebé': [18, 19, 20, 21],
    'Niño': [22, 23, 24, 25, 26],
    'Junior': [27, 28, 29, 30, 31, 32],
    'Mujer': [33, 34, 35, 36, 37, 38, 39],
    'Hombre': [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43]
  };

  useEffect(() => {
    if (isOpen) {
      fetchInitialData();
    }
  }, [isOpen, productToEdit]);

  const fetchInitialData = async () => {
    try {
      const [prodRes, sizeRes] = await Promise.all([
        fetch('http://localhost:8081/api/productos'),
        fetch('http://localhost:8081/api/tallas')
      ]);
      const [prods, szs] = await Promise.all([prodRes.json(), sizeRes.json()]);
      setProducts(prods);
      setAllSizes(szs);
      
      if (productToEdit) {
        handleProductChange(productToEdit.id, prods, szs);
      } else if (prods.length > 0) {
        handleProductChange(prods[0].id, prods, szs);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleProductChange = async (prodId, prodsList = products, szsList = allSizes) => {
    const prod = prodsList.find(p => p.id === parseInt(prodId));
    setSelectedProduct(prod);
    
    if (prod && prod.categoria) {
      const range = SIZE_RANGES[prod.categoria.nombre] || [];
      const filtered = szsList.filter(s => range.includes(parseInt(s.nombre)));
      setFilteredSizes(filtered);
      
      // Obtener stock actual para pre-rellenar
      try {
        const res = await fetch(`http://localhost:8081/api/inventario/producto/${prod.id}`);
        const currentInventory = await res.json();
        
        const initialEntries = {};
        filtered.forEach(s => {
          const existing = currentInventory.find(i => i.talla.id === s.id);
          initialEntries[s.id] = existing ? existing.stock : 0;
        });
        setStockEntries(initialEntries);
      } catch (e) {
        console.error("Error fetching current stock:", e);
      }
    }
  };

  const handleStockChange = (tallaId, value) => {
    setStockEntries({ ...stockEntries, [tallaId]: parseInt(value) || 0 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      productoId: selectedProduct.id,
      stockMinimoGlobal: selectedProduct.stockMinimoGlobal || 5,
      items: Object.entries(stockEntries).map(([tallaId, cantidad]) => ({
        tallaId: parseInt(tallaId),
        cantidad
      }))
    };

    try {
      const response = await fetch('http://localhost:8081/api/inventario/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        onSave();
        onClose();
      }
    } catch (error) {
      console.error('Error in bulk update:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="inventory-modal-content" style={{ maxWidth: '600px' }}>
        <h3>{productToEdit ? 'Editar Inventario' : 'Entrada de Stock Masiva'}</h3>
        <p className="helper-text">
          {productToEdit ? `Ajustando stock para: ${productToEdit.nombre}` : 'Registra las unidades disponibles por cada talla.'}
        </p>
        
        <form onSubmit={handleSubmit} className="inventory-modal-form" style={{ marginTop: '20px' }}>
          <div className="form-group">
            <label>Producto</label>
            <select 
              value={selectedProduct?.id || ''} 
              onChange={(e) => handleProductChange(e.target.value)}
              disabled={!!productToEdit}
            >
              {products.map(p => <option key={p.id} value={p.id}>{p.nombre} ({p.categoria?.nombre})</option>)}
            </select>
          </div>

          <div className="size-grid" style={{ 
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', 
            maxHeight: '300px', overflowY: 'auto', padding: '10px',
            background: 'var(--bg-input)', borderRadius: '8px'
          }}>
            {filteredSizes.map(talla => (
              <div key={talla.id} className="form-group" style={{ textAlign: 'center' }}>
                <label>Talla {talla.nombre}</label>
                <input 
                  type="number" min="0"
                  value={stockEntries[talla.id] || 0} 
                  onChange={(e) => handleStockChange(talla.id, e.target.value)}
                  style={{ textAlign: 'center' }}
                />
              </div>
            ))}
          </div>

          <div className="form-group">
            <label>Stock Mínimo Global (Alerta Dashboard)</label>
            <input 
              type="number" 
              value={selectedProduct?.stockMinimoGlobal || 5} 
              onChange={(e) => setSelectedProduct({...selectedProduct, stockMinimoGlobal: parseInt(e.target.value)})}
            />
            <p className="helper-text">Si el total de pares baja de este número, aparecerá una alerta.</p>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">Cancelar</button>
            <button type="submit" className="btn-primary">Actualizar Stock</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InventoryModal;
