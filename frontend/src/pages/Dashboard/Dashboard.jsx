import { useState, useEffect } from 'react';
import { useNavigate, Link, Outlet } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('bifrost_user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('bifrost_user');
    navigate('/login');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebarMobile = () => {
    if (window.innerWidth <= 768) {
      setIsSidebarOpen(false);
    }
  };

  if (!user) return null; // No renderizar hasta tener el usuario

  const isAdmin = user.rol === 'ADMIN';

  return (
    <div className="dashboard-container">
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">B</div>
          <span className="logo-text">BIFROST</span>
          <button className="mobile-close-btn" onClick={toggleSidebar}>×</button>
        </div>

        <nav className="sidebar-menu">
          {isAdmin && <Link to="/dashboard" className="menu-item" onClick={closeSidebarMobile}>Dashboard</Link>}
          {isAdmin && <Link to="/dashboard/productos" className="menu-item" onClick={closeSidebarMobile}>Productos</Link>}
          {isAdmin && <Link to="/dashboard/inventario" className="menu-item" onClick={closeSidebarMobile}>Inventario</Link>}
          
          <Link to="/dashboard/ventas" className="menu-item" onClick={closeSidebarMobile}>🛒 Punto de Venta</Link>
          <Link to="/dashboard/ventas/historial" className="menu-item" onClick={closeSidebarMobile}>📜 Historial</Link>
          <Link to="/dashboard/clientes" className="menu-item" onClick={closeSidebarMobile}>Clientes</Link>
          
          {isAdmin && <Link to="/dashboard/usuarios" className="menu-item" onClick={closeSidebarMobile}>Usuarios</Link>}
          {isAdmin && <Link to="/dashboard/reportes" className="menu-item" onClick={closeSidebarMobile}>Reportes</Link>}
          {isAdmin && <Link to="/dashboard/configuracion" className="menu-item" onClick={closeSidebarMobile}>Configuración</Link>}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="menu-item logout-btn">
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <button className="hamburger-btn" onClick={toggleSidebar}>
              ☰
            </button>
            <h1>Bifrost System</h1>
          </div>
          <div className="user-profile">
            <div className="user-info hide-mobile">
              <p style={{ fontWeight: 600 }}>{user.nombre}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                {isAdmin ? 'Administrador' : 'Vendedor'}
              </p>
            </div>
            <div className="user-avatar">{user.nombre.charAt(0).toUpperCase()}</div>
          </div>
        </header>

        {/* Aquí se renderizarán las sub-páginas (Productos, Inventario, etc.) */}
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
