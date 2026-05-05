import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import './Reports.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Reports = () => {
  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVentas = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/ventas');
        const data = await response.json();
        setVentas(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching ventas:', error);
        setLoading(false);
      }
    };
    fetchVentas();
  }, []);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Cargando datos de reportes...</div>;
  }

  // Preparar datos para los gráficos
  
  // 1. Ventas por método de pago (Doughnut)
  const metodosPago = {};
  ventas.forEach(v => {
    metodosPago[v.metodoPago] = (metodosPago[v.metodoPago] || 0) + v.total;
  });

  const doughnutData = {
    labels: Object.keys(metodosPago),
    datasets: [
      {
        data: Object.values(metodosPago),
        backgroundColor: [
          'rgba(124, 58, 237, 0.8)', // accent
          'rgba(34, 197, 94, 0.8)',  // success
          'rgba(59, 130, 246, 0.8)'  // blue
        ],
        borderColor: [
          'rgba(124, 58, 237, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)'
        ],
        borderWidth: 1,
      },
    ],
  };

  // 2. Ventas por fecha (últimos días activos)
  const ventasPorDia = {};
  ventas.forEach(v => {
    const fecha = new Date(v.fecha).toLocaleDateString('es-PE');
    ventasPorDia[fecha] = (ventasPorDia[fecha] || 0) + v.total;
  });
  
  const fechasOrdenadas = Object.keys(ventasPorDia).reverse(); 

  const lineData = {
    labels: fechasOrdenadas,
    datasets: [
      {
        label: 'Ingresos Diarios (S/)',
        data: fechasOrdenadas.map(f => ventasPorDia[f]),
        borderColor: 'rgba(124, 58, 237, 1)',
        backgroundColor: 'rgba(124, 58, 237, 0.2)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  return (
    <div className="reports-container">
      <div className="page-header">
        <h2>Reportes y Análisis</h2>
        <p className="helper-text">Visualiza el rendimiento de la tienda con datos en tiempo real.</p>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Ingresos por Día</h3>
          <div className="chart-wrapper">
            <Line data={lineData} options={{ maintainAspectRatio: false, responsive: true }} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Ingresos por Método de Pago</h3>
          <div className="chart-wrapper doughnut-wrapper">
            <Doughnut data={doughnutData} options={{ maintainAspectRatio: false, responsive: true }} />
          </div>
        </div>
      </div>
      
      <div className="summary-cards">
        <div className="summary-card">
          <h4>Total Ventas Históricas</h4>
          <p className="summary-value">S/ {ventas.reduce((acc, v) => acc + v.total, 0).toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h4>Total Transacciones</h4>
          <p className="summary-value">{ventas.length}</p>
        </div>
        <div className="summary-card">
          <h4>Promedio por Venta</h4>
          <p className="summary-value">S/ {ventas.length > 0 ? (ventas.reduce((acc, v) => acc + v.total, 0) / ventas.length).toFixed(2) : '0.00'}</p>
        </div>
      </div>
    </div>
  );
};

export default Reports;
