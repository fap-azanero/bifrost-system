import React from 'react';
import './Home.css';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Home = () => {
  const [stats, setStats] = React.useState({
    totalProductos: 0,
    alertasStock: 0,
    ventasHoy: 0,
    ventasMes: 0,
    ventasUltimaSemana: {}
  });

  React.useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/dashboard/stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  // Datos para el gráfico
  const salesData = {
    labels: stats.ventasUltimaSemana ? Object.keys(stats.ventasUltimaSemana) : [],
    datasets: [
      {
        label: 'Ventas (S/)',
        data: stats.ventasUltimaSemana ? Object.values(stats.ventasUltimaSemana) : [],
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.2)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#8b5cf6',
        pointRadius: 4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { grid: { color: '#2a2a2a' }, ticks: { color: '#a0a0a0' } },
      x: { grid: { display: false }, ticks: { color: '#a0a0a0' } },
    },
  };

  return (
    <div className="home-container">
      {/* KPIs Superiores */}
      <section className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">VENTAS HOY</p>
          <p className="stat-value">S/ {stats.ventasHoy.toFixed(2)}</p>
          <span className="trend-up">Sin datos suficientes</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">VENTAS ESTE MES</p>
          <p className="stat-value">S/ {stats.ventasMes.toFixed(2)}</p>
          <span className="trend-up">Iniciando mes</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">TOTAL PRODUCTOS</p>
          <p className="stat-value">{stats.totalProductos}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">ALERTAS STOCK</p>
          <p className="stat-value" style={{ color: stats.alertasStock > 0 ? 'var(--error)' : 'var(--success)' }}>
            {stats.alertasStock}
          </p>
        </div>
      </section>

      {/* Grid Principal: Gráfico + Listas */}
      <div className="dashboard-grid">
        <div className="chart-section">
          <h3 style={{ marginBottom: '20px' }}>Ventas últimos 7 días</h3>
          <Line options={chartOptions} data={salesData} />
        </div>

        <div className="info-cards-section">
          <div className="table-summary">
            <h3>Productos más vendidos</h3>
            <div className="summary-list">
              <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>No hay ventas registradas aún.</p>
            </div>
          </div>

          <div className="table-summary">
            <h3>Stock bajo</h3>
            <div className="summary-list">
              {stats.alertasStock === 0 ? (
                <p style={{ color: 'var(--success)', fontSize: '0.85rem' }}>Todo el stock está al día.</p>
              ) : (
                <p style={{ color: 'var(--error)', fontSize: '0.85rem' }}>Tienes {stats.alertasStock} alertas pendientes.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
