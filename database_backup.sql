--
-- PostgreSQL database dump
--

\restrict JCNvMGhWSnm1AD5pJveShAvYVQIOAo5rdIFOQcccsD9rXd26KRM4ZlnP9GcArD7

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

DROP DATABASE bifrost_db;
--
-- Name: bifrost_db; Type: DATABASE; Schema: -; Owner: postgres
--

CREATE DATABASE bifrost_db WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'Spanish_Spain.1252';


ALTER DATABASE bifrost_db OWNER TO postgres;

\unrestrict JCNvMGhWSnm1AD5pJveShAvYVQIOAo5rdIFOQcccsD9rXd26KRM4ZlnP9GcArD7
\connect bifrost_db
\restrict JCNvMGhWSnm1AD5pJveShAvYVQIOAo5rdIFOQcccsD9rXd26KRM4ZlnP9GcArD7

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: metodo_pago; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.metodo_pago AS ENUM (
    'EFECTIVO',
    'TARJETA',
    'TRANSFERENCIA'
);


ALTER TYPE public.metodo_pago OWNER TO postgres;

--
-- Name: rol_usuario; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.rol_usuario AS ENUM (
    'ADMIN',
    'VENDEDOR'
);


ALTER TYPE public.rol_usuario OWNER TO postgres;

--
-- Name: tipo_cliente; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.tipo_cliente AS ENUM (
    'NUEVO',
    'FRECUENTE'
);


ALTER TYPE public.tipo_cliente OWNER TO postgres;

--
-- Name: fn_cantidad_clientes(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.fn_cantidad_clientes() RETURNS integer
    LANGUAGE plpgsql
    AS $$
DECLARE
    total INT;
BEGIN
    SELECT COUNT(*) INTO total FROM clientes;
    RETURN total;
END;
$$;


ALTER FUNCTION public.fn_cantidad_clientes() OWNER TO postgres;

--
-- Name: fn_ganancia_producto(integer); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.fn_ganancia_producto(id_prod integer) RETURNS numeric
    LANGUAGE plpgsql
    AS $$
DECLARE
    ganancia DECIMAL;
BEGIN
    SELECT (precio_venta - precio_compra) INTO ganancia
    FROM productos
    WHERE id = id_prod;
    
    RETURN ganancia;
END;
$$;


ALTER FUNCTION public.fn_ganancia_producto(id_prod integer) OWNER TO postgres;

--
-- Name: fn_stock_actual(integer, integer); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.fn_stock_actual(id_prod integer, id_tal integer) RETURNS integer
    LANGUAGE plpgsql
    AS $$
DECLARE
    cantidad INT;
BEGIN
    SELECT stock INTO cantidad
    FROM inventario
    WHERE producto_id = id_prod AND talla_id = id_tal;
    
    RETURN cantidad;
END;
$$;


ALTER FUNCTION public.fn_stock_actual(id_prod integer, id_tal integer) OWNER TO postgres;

--
-- Name: sp_agregar_stock(integer, integer, integer); Type: PROCEDURE; Schema: public; Owner: postgres
--

CREATE PROCEDURE public.sp_agregar_stock(IN id_prod integer, IN id_tal integer, IN cantidad integer)
    LANGUAGE plpgsql
    AS $$
BEGIN
    UPDATE inventario 
    SET stock = stock + cantidad
    WHERE producto_id = id_prod AND talla_id = id_tal;
END;
$$;


ALTER PROCEDURE public.sp_agregar_stock(IN id_prod integer, IN id_tal integer, IN cantidad integer) OWNER TO postgres;

--
-- Name: sp_cambiar_precio(integer, numeric); Type: PROCEDURE; Schema: public; Owner: postgres
--

CREATE PROCEDURE public.sp_cambiar_precio(IN id_prod integer, IN nuevo_precio numeric)
    LANGUAGE plpgsql
    AS $$
BEGIN
    UPDATE productos 
    SET precio_venta = nuevo_precio
    WHERE id = id_prod;
END;
$$;


ALTER PROCEDURE public.sp_cambiar_precio(IN id_prod integer, IN nuevo_precio numeric) OWNER TO postgres;

--
-- Name: sp_nuevo_cliente(character varying, character varying); Type: PROCEDURE; Schema: public; Owner: postgres
--

CREATE PROCEDURE public.sp_nuevo_cliente(IN nom character varying, IN tel character varying)
    LANGUAGE plpgsql
    AS $$
BEGIN
    INSERT INTO clientes (nombre, telefono)
    VALUES (nom, tel);
END;
$$;


ALTER PROCEDURE public.sp_nuevo_cliente(IN nom character varying, IN tel character varying) OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: categorias; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categorias (
    id integer NOT NULL,
    nombre character varying(50) NOT NULL,
    descripcion text
);


ALTER TABLE public.categorias OWNER TO postgres;

--
-- Name: categorias_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.categorias_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.categorias_id_seq OWNER TO postgres;

--
-- Name: categorias_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.categorias_id_seq OWNED BY public.categorias.id;


--
-- Name: clientes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.clientes (
    id integer NOT NULL,
    nombre character varying(100) NOT NULL,
    telefono character varying(20),
    email character varying(100),
    tipo public.tipo_cliente DEFAULT 'NUEVO'::public.tipo_cliente,
    fecha_registro timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.clientes OWNER TO postgres;

--
-- Name: clientes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.clientes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.clientes_id_seq OWNER TO postgres;

--
-- Name: clientes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.clientes_id_seq OWNED BY public.clientes.id;


--
-- Name: detalle_ventas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.detalle_ventas (
    id integer NOT NULL,
    venta_id integer,
    producto_id integer,
    talla_id integer,
    cantidad integer NOT NULL,
    precio_unitario numeric(38,2) NOT NULL,
    subtotal numeric(38,2) NOT NULL
);


ALTER TABLE public.detalle_ventas OWNER TO postgres;

--
-- Name: detalle_ventas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.detalle_ventas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.detalle_ventas_id_seq OWNER TO postgres;

--
-- Name: detalle_ventas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.detalle_ventas_id_seq OWNED BY public.detalle_ventas.id;


--
-- Name: inventario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.inventario (
    id integer NOT NULL,
    producto_id integer,
    talla_id integer,
    stock integer DEFAULT 0,
    alerta_minima integer DEFAULT 5
);


ALTER TABLE public.inventario OWNER TO postgres;

--
-- Name: inventario_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.inventario_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.inventario_id_seq OWNER TO postgres;

--
-- Name: inventario_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.inventario_id_seq OWNED BY public.inventario.id;


--
-- Name: productos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.productos (
    id integer NOT NULL,
    codigo character varying(20) NOT NULL,
    nombre character varying(100) NOT NULL,
    marca character varying(50),
    precio_compra numeric(38,2) NOT NULL,
    precio_venta numeric(38,2) NOT NULL,
    categoria_id integer,
    imagen_url character varying(255),
    stock_minimo_global integer
);


ALTER TABLE public.productos OWNER TO postgres;

--
-- Name: productos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.productos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.productos_id_seq OWNER TO postgres;

--
-- Name: productos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.productos_id_seq OWNED BY public.productos.id;


--
-- Name: tallas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tallas (
    id integer NOT NULL,
    nombre character varying(10) NOT NULL
);


ALTER TABLE public.tallas OWNER TO postgres;

--
-- Name: tallas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tallas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tallas_id_seq OWNER TO postgres;

--
-- Name: tallas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tallas_id_seq OWNED BY public.tallas.id;


--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuarios (
    id bigint NOT NULL,
    nombre character varying(100) NOT NULL,
    email character varying(100) NOT NULL,
    password character varying(255) NOT NULL,
    rol public.rol_usuario DEFAULT 'VENDEDOR'::public.rol_usuario,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.usuarios OWNER TO postgres;

--
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuarios_id_seq OWNER TO postgres;

--
-- Name: usuarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuarios_id_seq OWNED BY public.usuarios.id;


--
-- Name: ventas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ventas (
    id integer NOT NULL,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    cliente_id integer,
    usuario_id bigint,
    total numeric(38,2) NOT NULL,
    metodo public.metodo_pago DEFAULT 'EFECTIVO'::public.metodo_pago,
    metodo_pago character varying(255)
);


ALTER TABLE public.ventas OWNER TO postgres;

--
-- Name: ventas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.ventas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.ventas_id_seq OWNER TO postgres;

--
-- Name: ventas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.ventas_id_seq OWNED BY public.ventas.id;


--
-- Name: categorias id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categorias ALTER COLUMN id SET DEFAULT nextval('public.categorias_id_seq'::regclass);


--
-- Name: clientes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes ALTER COLUMN id SET DEFAULT nextval('public.clientes_id_seq'::regclass);


--
-- Name: detalle_ventas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_ventas ALTER COLUMN id SET DEFAULT nextval('public.detalle_ventas_id_seq'::regclass);


--
-- Name: inventario id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.inventario ALTER COLUMN id SET DEFAULT nextval('public.inventario_id_seq'::regclass);


--
-- Name: productos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productos ALTER COLUMN id SET DEFAULT nextval('public.productos_id_seq'::regclass);


--
-- Name: tallas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tallas ALTER COLUMN id SET DEFAULT nextval('public.tallas_id_seq'::regclass);


--
-- Name: usuarios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id SET DEFAULT nextval('public.usuarios_id_seq'::regclass);


--
-- Name: ventas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ventas ALTER COLUMN id SET DEFAULT nextval('public.ventas_id_seq'::regclass);


--
-- Data for Name: categorias; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.categorias VALUES (1, 'Urbano', 'Calzado para uso diario y moda');
INSERT INTO public.categorias VALUES (2, 'Bebé', NULL);
INSERT INTO public.categorias VALUES (3, 'Niño', NULL);
INSERT INTO public.categorias VALUES (4, 'Junior', NULL);
INSERT INTO public.categorias VALUES (5, 'Mujer', NULL);
INSERT INTO public.categorias VALUES (6, 'Hombre', NULL);


--
-- Data for Name: clientes; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: detalle_ventas; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.detalle_ventas VALUES (1, 1, 3, 16, 1, 110.00, 110.00);
INSERT INTO public.detalle_ventas VALUES (2, 2, 3, 17, 1, 110.00, 110.00);
INSERT INTO public.detalle_ventas VALUES (3, 2, 2, 7, 1, 100.00, 100.00);
INSERT INTO public.detalle_ventas VALUES (4, 3, 4, 16, 1, 120.00, 120.00);
INSERT INTO public.detalle_ventas VALUES (5, 3, 4, 18, 1, 120.00, 120.00);
INSERT INTO public.detalle_ventas VALUES (6, 3, 4, 21, 1, 120.00, 120.00);
INSERT INTO public.detalle_ventas VALUES (7, 4, 3, 20, 1, 110.00, 110.00);
INSERT INTO public.detalle_ventas VALUES (8, 5, 3, 21, 1, 110.00, 110.00);
INSERT INTO public.detalle_ventas VALUES (9, 6, 3, 17, 1, 110.00, 110.00);
INSERT INTO public.detalle_ventas VALUES (10, 7, 7, 2, 1, 160.00, 160.00);
INSERT INTO public.detalle_ventas VALUES (11, 8, 8, 1, 1, 140.00, 140.00);


--
-- Data for Name: inventario; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.inventario VALUES (9, 3, 18, 0, 5);
INSERT INTO public.inventario VALUES (10, 3, 19, 1, 5);
INSERT INTO public.inventario VALUES (4, 2, 8, 0, 1);
INSERT INTO public.inventario VALUES (5, 2, 9, 0, 1);
INSERT INTO public.inventario VALUES (6, 2, 10, 0, 1);
INSERT INTO public.inventario VALUES (7, 3, 16, 0, 5);
INSERT INTO public.inventario VALUES (3, 2, 7, 0, 1);
INSERT INTO public.inventario VALUES (14, 4, 17, 0, 1);
INSERT INTO public.inventario VALUES (16, 4, 19, 0, 1);
INSERT INTO public.inventario VALUES (17, 4, 20, 0, 1);
INSERT INTO public.inventario VALUES (13, 4, 16, 0, 1);
INSERT INTO public.inventario VALUES (15, 4, 18, 0, 1);
INSERT INTO public.inventario VALUES (18, 4, 21, 0, 1);
INSERT INTO public.inventario VALUES (11, 3, 20, 0, 5);
INSERT INTO public.inventario VALUES (12, 3, 21, 0, 5);
INSERT INTO public.inventario VALUES (8, 3, 17, 0, 5);
INSERT INTO public.inventario VALUES (19, 7, 1, 1, 5);
INSERT INTO public.inventario VALUES (21, 7, 3, 0, 5);
INSERT INTO public.inventario VALUES (22, 7, 4, 0, 5);
INSERT INTO public.inventario VALUES (23, 7, 5, 0, 5);
INSERT INTO public.inventario VALUES (24, 7, 6, 1, 5);
INSERT INTO public.inventario VALUES (25, 7, 22, 0, 5);
INSERT INTO public.inventario VALUES (26, 7, 23, 0, 5);
INSERT INTO public.inventario VALUES (27, 7, 24, 0, 5);
INSERT INTO public.inventario VALUES (28, 7, 25, 0, 5);
INSERT INTO public.inventario VALUES (29, 7, 26, 0, 5);
INSERT INTO public.inventario VALUES (20, 7, 2, 1, 5);
INSERT INTO public.inventario VALUES (31, 8, 2, 0, 5);
INSERT INTO public.inventario VALUES (32, 8, 3, 1, 5);
INSERT INTO public.inventario VALUES (33, 8, 4, 0, 5);
INSERT INTO public.inventario VALUES (34, 8, 5, 1, 5);
INSERT INTO public.inventario VALUES (35, 8, 6, 3, 5);
INSERT INTO public.inventario VALUES (36, 8, 22, 0, 5);
INSERT INTO public.inventario VALUES (37, 8, 23, 0, 5);
INSERT INTO public.inventario VALUES (38, 8, 24, 0, 5);
INSERT INTO public.inventario VALUES (39, 8, 25, 0, 5);
INSERT INTO public.inventario VALUES (40, 8, 26, 0, 5);
INSERT INTO public.inventario VALUES (30, 8, 1, 0, 5);


--
-- Data for Name: productos; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.productos VALUES (3, '003', 'Prueba 3', 'China', 60.00, 110.00, 4, NULL, 5);
INSERT INTO public.productos VALUES (2, '002', 'Prueba 2', 'China', 50.00, 100.00, 2, NULL, 1);
INSERT INTO public.productos VALUES (4, '004', 'prueba 4', 'China', 60.00, 120.00, 4, NULL, 1);
INSERT INTO public.productos VALUES (6, '006', 'prueba 9', 'China', 70.00, 120.00, 4, NULL, 5);
INSERT INTO public.productos VALUES (7, '0020', 'producto 20', 'china', 80.00, 160.00, 6, NULL, 5);
INSERT INTO public.productos VALUES (8, '120', 'zapatilla trujilla', 'trujilla', 70.00, 140.00, 6, NULL, 5);


--
-- Data for Name: tallas; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.tallas VALUES (1, '38');
INSERT INTO public.tallas VALUES (2, '39');
INSERT INTO public.tallas VALUES (3, '40');
INSERT INTO public.tallas VALUES (4, '41');
INSERT INTO public.tallas VALUES (5, '42');
INSERT INTO public.tallas VALUES (6, '43');
INSERT INTO public.tallas VALUES (7, '18');
INSERT INTO public.tallas VALUES (8, '19');
INSERT INTO public.tallas VALUES (9, '20');
INSERT INTO public.tallas VALUES (10, '21');
INSERT INTO public.tallas VALUES (11, '22');
INSERT INTO public.tallas VALUES (12, '23');
INSERT INTO public.tallas VALUES (13, '24');
INSERT INTO public.tallas VALUES (14, '25');
INSERT INTO public.tallas VALUES (15, '26');
INSERT INTO public.tallas VALUES (16, '27');
INSERT INTO public.tallas VALUES (17, '28');
INSERT INTO public.tallas VALUES (18, '29');
INSERT INTO public.tallas VALUES (19, '30');
INSERT INTO public.tallas VALUES (20, '31');
INSERT INTO public.tallas VALUES (21, '32');
INSERT INTO public.tallas VALUES (22, '33');
INSERT INTO public.tallas VALUES (23, '34');
INSERT INTO public.tallas VALUES (24, '35');
INSERT INTO public.tallas VALUES (25, '36');
INSERT INTO public.tallas VALUES (26, '37');


--
-- Data for Name: usuarios; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.usuarios VALUES (2, 'Vendedor Uno', 'vendedor@bifrost.com', 'vendedor1', 'VENDEDOR', '2026-05-05 14:34:50.067222');
INSERT INTO public.usuarios VALUES (1, 'Admin Bifrost', 'admin@bifrost.com', '$2a$10$vQoHuSThCCqD0mbocKHdjemSw6GHMxmkgGSSzDOk5m5vHax4byAoC', 'ADMIN', '2026-04-28 20:50:53.010603');


--
-- Data for Name: ventas; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.ventas VALUES (1, '2026-04-28 23:28:41.589959', NULL, NULL, 110.00, 'EFECTIVO', 'Efectivo');
INSERT INTO public.ventas VALUES (2, '2026-04-28 23:55:09.470553', NULL, NULL, 210.00, 'EFECTIVO', 'Yape/Plin');
INSERT INTO public.ventas VALUES (3, '2026-04-29 10:15:08.537459', NULL, NULL, 360.00, 'EFECTIVO', 'Yape/Plin');
INSERT INTO public.ventas VALUES (4, '2026-04-29 17:50:55.355336', NULL, NULL, 110.00, 'EFECTIVO', 'Efectivo');
INSERT INTO public.ventas VALUES (5, '2026-05-06 22:31:37.78296', NULL, NULL, 110.00, 'EFECTIVO', 'Efectivo');
INSERT INTO public.ventas VALUES (6, '2026-05-06 22:31:51.082042', NULL, NULL, 110.00, 'EFECTIVO', 'Efectivo');
INSERT INTO public.ventas VALUES (7, '2026-05-13 14:20:28.254715', NULL, NULL, 160.00, 'EFECTIVO', 'Yape/Plin');
INSERT INTO public.ventas VALUES (8, '2026-06-10 14:14:04.627788', NULL, NULL, 140.00, 'EFECTIVO', 'Efectivo');


--
-- Name: categorias_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.categorias_id_seq', 11, true);


--
-- Name: clientes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.clientes_id_seq', 1, false);


--
-- Name: detalle_ventas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.detalle_ventas_id_seq', 11, true);


--
-- Name: inventario_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.inventario_id_seq', 40, true);


--
-- Name: productos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.productos_id_seq', 8, true);


--
-- Name: tallas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tallas_id_seq', 52, true);


--
-- Name: usuarios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuarios_id_seq', 2, true);


--
-- Name: ventas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.ventas_id_seq', 8, true);


--
-- Name: categorias categorias_nombre_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categorias
    ADD CONSTRAINT categorias_nombre_key UNIQUE (nombre);


--
-- Name: categorias categorias_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categorias
    ADD CONSTRAINT categorias_pkey PRIMARY KEY (id);


--
-- Name: clientes clientes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_pkey PRIMARY KEY (id);


--
-- Name: detalle_ventas detalle_ventas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_ventas
    ADD CONSTRAINT detalle_ventas_pkey PRIMARY KEY (id);


--
-- Name: inventario inventario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT inventario_pkey PRIMARY KEY (id);


--
-- Name: inventario inventario_producto_id_talla_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT inventario_producto_id_talla_id_key UNIQUE (producto_id, talla_id);


--
-- Name: productos productos_codigo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_codigo_key UNIQUE (codigo);


--
-- Name: productos productos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_pkey PRIMARY KEY (id);


--
-- Name: tallas tallas_nombre_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tallas
    ADD CONSTRAINT tallas_nombre_key UNIQUE (nombre);


--
-- Name: tallas tallas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tallas
    ADD CONSTRAINT tallas_pkey PRIMARY KEY (id);


--
-- Name: inventario ukow2w9lwun8ers5r5igj68w072; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT ukow2w9lwun8ers5r5igj68w072 UNIQUE (producto_id, talla_id);


--
-- Name: usuarios usuarios_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: ventas ventas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ventas
    ADD CONSTRAINT ventas_pkey PRIMARY KEY (id);


--
-- Name: detalle_ventas detalle_ventas_producto_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_ventas
    ADD CONSTRAINT detalle_ventas_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES public.productos(id);


--
-- Name: detalle_ventas detalle_ventas_talla_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_ventas
    ADD CONSTRAINT detalle_ventas_talla_id_fkey FOREIGN KEY (talla_id) REFERENCES public.tallas(id);


--
-- Name: detalle_ventas detalle_ventas_venta_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_ventas
    ADD CONSTRAINT detalle_ventas_venta_id_fkey FOREIGN KEY (venta_id) REFERENCES public.ventas(id) ON DELETE CASCADE;


--
-- Name: inventario inventario_producto_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT inventario_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES public.productos(id) ON DELETE CASCADE;


--
-- Name: inventario inventario_talla_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT inventario_talla_id_fkey FOREIGN KEY (talla_id) REFERENCES public.tallas(id);


--
-- Name: productos productos_categoria_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_categoria_id_fkey FOREIGN KEY (categoria_id) REFERENCES public.categorias(id);


--
-- Name: ventas ventas_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ventas
    ADD CONSTRAINT ventas_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id);


--
-- Name: ventas ventas_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ventas
    ADD CONSTRAINT ventas_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id);


--
-- PostgreSQL database dump complete
--

\unrestrict JCNvMGhWSnm1AD5pJveShAvYVQIOAo5rdIFOQcccsD9rXd26KRM4ZlnP9GcArD7

