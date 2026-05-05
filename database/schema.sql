-- Esquema para PostgreSQL
-- Nota: Asegúrate de crear la base de datos 'bifrost_db' antes de ejecutar este script

-- Tipos ENUM personalizados
CREATE TYPE rol_usuario AS ENUM ('ADMIN', 'VENDEDOR');
CREATE TYPE tipo_cliente AS ENUM ('NUEVO', 'FRECUENTE');
CREATE TYPE metodo_pago AS ENUM ('EFECTIVO', 'TARJETA', 'TRANSFERENCIA');

-- Tabla de Categorías
CREATE TABLE IF NOT EXISTS categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion TEXT
);

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol rol_usuario DEFAULT 'VENDEDOR',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Productos
CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    marca VARCHAR(50),
    precio_compra DECIMAL(10, 2) NOT NULL,
    precio_venta DECIMAL(10, 2) NOT NULL,
    categoria_id INT REFERENCES categorias(id),
    imagen_url VARCHAR(255)
);

-- Tabla de Tallas
CREATE TABLE IF NOT EXISTS tallas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(10) NOT NULL UNIQUE
);

-- Inventario
CREATE TABLE IF NOT EXISTS inventario (
    id SERIAL PRIMARY KEY,
    producto_id INT REFERENCES productos(id) ON DELETE CASCADE,
    talla_id INT REFERENCES tallas(id),
    stock INT DEFAULT 0,
    alerta_minima INT DEFAULT 5,
    UNIQUE (producto_id, talla_id)
);

-- Tabla de Clientes
CREATE TABLE IF NOT EXISTS clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    email VARCHAR(100),
    tipo tipo_cliente DEFAULT 'NUEVO',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Ventas
CREATE TABLE IF NOT EXISTS ventas (
    id SERIAL PRIMARY KEY,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cliente_id INT REFERENCES clientes(id),
    usuario_id INT REFERENCES usuarios(id),
    total DECIMAL(10, 2) NOT NULL,
    metodo metodo_pago DEFAULT 'EFECTIVO'
);

-- Detalle de Venta
CREATE TABLE IF NOT EXISTS detalle_ventas (
    id SERIAL PRIMARY KEY,
    venta_id INT REFERENCES ventas(id) ON DELETE CASCADE,
    producto_id INT REFERENCES productos(id),
    talla_id INT REFERENCES tallas(id),
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL
);

-- Datos Iniciales
INSERT INTO categorias (nombre, descripcion) VALUES ('Urbano', 'Calzado para uso diario y moda');
INSERT INTO tallas (nombre) VALUES ('38'), ('39'), ('40'), ('41'), ('42'), ('43');
INSERT INTO usuarios (nombre, email, password, rol) VALUES ('Admin Bifrost', 'admin@bifrost.com', 'admin123', 'ADMIN');
