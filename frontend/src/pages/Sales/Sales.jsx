import React, { useState, useEffect } from 'react';
import './Sales.css';

const Sales = () => {
  const [products, setProducts] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [prodRes, invRes] = await Promise.all([
        fetch('http://localhost:8081/api/productos'),
        fetch('http://localhost:8081/api/inventario')
      ]);
      const prods = await prodRes.json();
      const inv = await invRes.json();
      setProducts(prods);
      setInventory(inv);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const getStockForProductSize = (productId, tallaId) => {
    const item = inventory.find(i => i.producto.id === productId && i.talla.id === tallaId);
    return item ? item.stock : 0;
  };

  const addToCart = (product, talla) => {
    const stock = getStockForProductSize(product.id, talla.id);
    if (stock <= 0) {
      alert("No hay stock disponible para esta talla.");
      return;
    }

    const existing = cart.find(item => item.product.id === product.id && item.talla.id === talla.id);
    if (existing) {
      if (existing.cantidad + 1 > stock) {
        alert("No puedes vender más de lo que hay en stock.");
        return;
      }
      setCart(cart.map(item =>
        (item.product.id === product.id && item.talla.id === talla.id)
          ? { ...item, cantidad: item.cantidad + 1, subtotal: (item.cantidad + 1) * product.precioVenta }
          : item
      ));
    } else {
      setCart([...cart, {
        product,
        talla,
        cantidad: 1,
        precioUnitario: product.precioVenta,
        subtotal: product.precioVenta
      }]);
    }
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.subtotal, 0);
  };

  const handleCompleteSale = async () => {
    if (cart.length === 0) return;

    const payload = {
      metodoPago: paymentMethod,
      total: calculateTotal(),
      items: cart.map(item => ({
        productoId: item.product.id,
        tallaId: item.talla.id,
        cantidad: item.cantidad,
        precioUnitario: item.precioUnitario,
        subtotal: item.subtotal
      }))
    };

    try {
      const response = await fetch('http://localhost:8081/api/ventas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert('¡Venta realizada con éxito!');
        setCart([]);
        fetchInitialData(); // Refrescar stock
      } else {
        const error = await response.text();
        alert('Error: ' + error);
      }
    } catch (error) {
      console.error('Error completing sale:', error);
    }
  };

  const filteredProducts = products.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.codigo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="sales-container">
      <div className="products-selection-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Buscar por nombre o código de barras..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="products-grid-sales">
          {filteredProducts.map(p => (
            <div key={p.id} className="sale-product-card">
              <div style={{ fontWeight: 600 }}>{p.nombre}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>S/ {p.precioVenta.toFixed(2)}</div>

              <div className="size-selector-chips">
                {/* Aquí mostramos solo las tallas que tienen stock en inventario */}
                {inventory
                  .filter(i => i.producto.id === p.id && i.stock > 0)
                  .map(i => (
                    <button
                      key={i.talla.id}
                      className="size-chip"
                      onClick={() => addToCart(p, i.talla)}
                    >
                      T{i.talla.nombre} ({i.stock})
                    </button>
                  ))
                }
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cart-section">
        <h3>Resumen de Venta</h3>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '40px' }}>Carrito vacío</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div>
                  <div style={{ fontWeight: 600 }}>{item.product.nombre}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Talla: {item.talla.nombre} x{item.cantidad}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ fontWeight: 600 }}>S/ {item.subtotal.toFixed(2)}</div>
                  <button onClick={() => removeFromCart(index)} style={{ border: 'none', background: 'transparent', color: 'var(--error)', cursor: 'pointer' }}>×</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="payment-method" style={{ marginTop: '20px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Método de Pago</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '8px', background: 'var(--bg-input)', color: 'white', border: '1px solid var(--border)' }}
          >
            <option>Efectivo</option>
            <option>Tarjeta</option>
            <option>Yape/Plin</option>
            <option>Transferencia</option>
          </select>
        </div>

        <div className="cart-total">
          <span>Total:</span>
          <span style={{ color: 'var(--primary)' }}>S/ {calculateTotal().toFixed(2)}</span>
        </div>

        <button
          className="btn-complete-sale"
          disabled={cart.length === 0}
          onClick={handleCompleteSale}
        >
          REGISTRAR VENTA
        </button>
      </div>
    </div>
  );
};

export default Sales;
