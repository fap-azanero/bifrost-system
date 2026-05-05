import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import loginSneaker from '../../assets/login-sneaker.png';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (response.ok) {
        const user = await response.json();
        // Guardar la sesión en localStorage
        localStorage.setItem('bifrost_user', JSON.stringify(user));
        // Redirigir al dashboard
        navigate('/dashboard');
      } else {
        alert('Credenciales incorrectas. Intenta de nuevo.');
      }
    } catch (error) {
      console.error('Error al conectar con el backend:', error);
      alert('No se pudo conectar con el servidor.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-image-section">
        <img src={loginSneaker} alt="Premium Sneaker" />
        <div className="login-image-overlay"></div>
      </div>

      <div className="login-form-section">
        <div className="login-box">
          <div className="logo-container">
            <div className="logo-icon">B</div>
            <h1 className="logo-text">BIFROST SYSTEM</h1>
            <p className="logo-subtitle">Inicia sesión para continuar</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Correo electrónico</label>
              <div className="input-wrapper">
                <input 
                  type="email" 
                  placeholder="correo@ejemplo.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Contraseña</label>
              <div className="input-wrapper">
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" /> Recordarme
              </label>
              <a href="#" className="forgot-password">¿Olvidaste tu contraseña?</a>
            </div>

            <button type="submit" className="login-btn">
              Iniciar sesión
            </button>
          </form>

          <p className="login-footer">
            BIFROST SYSTEM © 2024
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
