import React, { useState, useEffect } from 'react';
import './ProductModal.css';

const ProductModal = ({ isOpen, onClose, onSave }) => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    marca: '',
    precioCompra: '',
    precioVenta: '',
    categoria: { id: '' }
  });

  useEffect(() => {
    if (isOpen) {
      fetchCategories();
    }
  }, [isOpen]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/categorias');
      const data = await response.json();
      setCategories(data);
      if (data.length > 0) {
        setFormData(prev => ({ ...prev, categoria: { id: data[0].id } }));
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'categoriaId') {
      setFormData({ ...formData, categoria: { id: value } });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8081/api/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        onSave();
        onClose();
        // Reset form
        setFormData({
          codigo: '', nombre: '', marca: '',
          precioCompra: '', precioVenta: '',
          categoria: { id: categories[0]?.id || '' }
        });
      }
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Nuevo Producto</h3>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Código</label>
            <input name="codigo" value={formData.codigo} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Nombre del Producto</label>
            <input name="nombre" value={formData.nombre} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Marca</label>
              <input name="marca" value={formData.marca} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Categoría</label>
              <select name="categoriaId" value={formData.categoria.id} onChange={handleChange}>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Precio Compra (S/)</label>
              <input type="number" step="0.01" name="precioCompra" value={formData.precioCompra} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Precio Venta (S/)</label>
              <input type="number" step="0.01" name="precioVenta" value={formData.precioVenta} onChange={handleChange} required />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">Cancelar</button>
            <button type="submit" className="btn-primary">Guardar Producto</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
