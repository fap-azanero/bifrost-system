import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Products from './pages/Products/Products';
import Inventory from './pages/Inventory/Inventory';
import Home from './pages/Home/Home';
import Sales from './pages/Sales/Sales';
import SalesHistory from './pages/Sales/SalesHistory';
import Clientes from './pages/Clientes/Clientes';
import Usuarios from './pages/Usuarios/Usuarios';
import Reports from './pages/Reports/Reports';
import Settings from './pages/Settings/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* Rutas Protegidas */}
        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['ADMIN', 'VENDEDOR']} />}>
          <Route element={<Dashboard />}>
            {/* Rutas exclusivas para ADMIN */}
            <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
              <Route index element={<Home />} />
              <Route path="productos" element={<Products />} />
              <Route path="inventario" element={<Inventory />} />
              <Route path="usuarios" element={<Usuarios />} />
              <Route path="reportes" element={<Reports />} />
              <Route path="configuracion" element={<Settings />} />
            </Route>

            {/* Rutas accesibles por VENDEDOR y ADMIN */}
            <Route path="ventas" element={<Sales />} />
            <Route path="ventas/historial" element={<SalesHistory />} />
            <Route path="clientes" element={<Clientes />} />
          </Route>
        </Route>
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
