import React, { useState, useEffect } from 'react';
import './SalesHistory.css';

const SalesHistory = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedSale, setExpandedSale] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/ventas');
      const data = await response.json();
      setSales(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching sales:', error);
      setLoading(false);
    }
  };

  const fetchFilteredSales = async () => {
    if (!startDate || !endDate) {
        alert('Por favor selecciona ambas fechas');
        return;
    }
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8080/api/ventas/filtrar?inicio=${startDate}&fin=${endDate}`);
      const data = await response.json();
      setSales(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching filtered sales:', error);
      setLoading(false);
    }
  };

  const clearFilters = () => {
      setStartDate('');
      setEndDate('');
      fetchSales();
  };

  const handleExportExcel = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/ventas/exportar', {
        method: 'GET',
      });
      if (!response.ok) {
        throw new Error('Error al generar el archivo Excel');
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'historial_ventas.xlsx';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting excel:', error);
      alert('Hubo un error al exportar a Excel');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('es-PE', options);
  };

  return (
    <div className="history-container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Historial de Ventas</h2>
          <p className="helper-text">Listado de todas las transacciones realizadas.</p>
        </div>
        <button className="btn-primary" onClick={handleExportExcel} style={{ backgroundColor: '#10b981' }}>
          🖨️ Exportar a Excel
        </button>
      </div>

      <div className="filters-section" style={{ display: 'flex', gap: '15px', marginBottom: '20px', alignItems: 'flex-end' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '5px' }}>Fecha Inicio:</label>
          <input 
            type="date" 
            value={startDate} 
            onChange={(e) => setStartDate(e.target.value)} 
            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-input)', color: 'white' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '5px' }}>Fecha Fin:</label>
          <input 
            type="date" 
            value={endDate} 
            onChange={(e) => setEndDate(e.target.value)} 
            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-input)', color: 'white' }}
          />
        </div>
        <button className="btn-primary" onClick={fetchFilteredSales}>Filtrar</button>
        <button className="btn-icon" onClick={clearFilters} style={{ padding: '8px 12px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}>Limpiar</button>
      </div>

      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center' }}>Cargando historial...</div>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>FECHA Y HORA</th>
              <th>MÉTODO</th>
              <th>PRODUCTOS</th>
              <th>TOTAL</th>
              <th>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <React.Fragment key={sale.id}>
                <tr>
                  <td>{formatDate(sale.fecha)}</td>
                  <td><span className="method-badge">{sale.metodoPago}</span></td>
                  <td>{sale.detalles?.length} items</td>
                  <td style={{ fontWeight: 700, color: 'var(--primary)' }}>S/ {sale.total.toFixed(2)}</td>
                  <td>
                    <button 
                      className="btn-icon" 
                      onClick={() => setExpandedSale(expandedSale === sale.id ? null : sale.id)}
                    >
                      {expandedSale === sale.id ? '🔼' : '👁️'}
                    </button>
                  </td>
                </tr>
                {expandedSale === sale.id && (
                  <tr className="sale-detail-row">
                    <td colSpan="5">
                      <div style={{ padding: '15px' }}>
                        <div style={{ fontWeight: 600, marginBottom: '10px' }}>Detalle de Productos:</div>
                        {sale.detalles?.map((det, idx) => (
                          <div key={idx} className="detail-pill">
                            {det.producto.nombre} - T{det.talla.nombre} ({det.cantidad} x S/ {det.precioUnitario.toFixed(2)})
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SalesHistory;
