-- Script de Creación de Base de Datos
-- Proyecto de Gestión de Proyectos, Clientes y Colaboradores

-- 1. Tabla Cliente
CREATE TABLE Cliente (
    codigocliente INT PRIMARY KEY,
    telefono VARCHAR(20),
    domicilio VARCHAR(255),
    razonsocial VARCHAR(100) NOT NULL
);

-- 2. Tabla Proyecto
CREATE TABLE Proyecto (
    codigo INT PRIMARY KEY,
    descripcion TEXT,
    cuantia DECIMAL(10, 2),
    fechainicio DATE,
    codigocliente INT,
    FOREIGN KEY (codigocliente) REFERENCES Cliente(codigocliente)
);

-- 3. Tabla Colaborador
CREATE TABLE Colaborador (
    nif VARCHAR(20) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    banco VARCHAR(100),
    domicilio VARCHAR(255),
    telefono VARCHAR(20),
    numcuenta VARCHAR(50)
);

-- 4. Tabla Tipo_Pago
CREATE TABLE Tipo_Pago (
    codigo INT PRIMARY KEY,
    descripcion VARCHAR(100) NOT NULL
);

-- 5. Tabla Participa (Relación N:M entre Proyecto y Colaborador)
CREATE TABLE Participa (
    codigo_proyecto INT,
    nif_colaborador VARCHAR(20),
    PRIMARY KEY (codigo_proyecto, nif_colaborador),
    FOREIGN KEY (codigo_proyecto) REFERENCES Proyecto(codigo),
    FOREIGN KEY (nif_colaborador) REFERENCES Colaborador(nif)
);

-- 6. Tabla Pago
CREATE TABLE Pago (
    numpago INT PRIMARY KEY,
    concepto VARCHAR(255),
    cantidad DECIMAL(10, 2) NOT NULL,
    fechapago DATE,
    nif_colaborador VARCHAR(20),
    codigo_tipopago INT,
    FOREIGN KEY (nif_colaborador) REFERENCES Colaborador(nif),
    FOREIGN KEY (codigo_tipopago) REFERENCES Tipo_Pago(codigo)
);

-- Datos de Ejemplo (INSERTs)

-- Clientes
INSERT INTO Cliente (codigocliente, telefono, domicilio, razonsocial) VALUES
(1, '555-0101', 'Av. Principal 123', 'Tech Solutions SA'),
(2, '555-0102', 'Calle Secundaria 456', 'Construcciones Norte'),
(3, '555-0103', 'Plaza Central 789', 'Consultora Global');

-- Proyectos
INSERT INTO Proyecto (codigo, descripcion, cuantia, fechainicio, codigocliente) VALUES
(101, 'Desarrollo Web E-commerce', 15000.00, '2023-01-15', 1),
(102, 'App Móvil Gestión', 25000.00, '2023-02-01', 1),
(103, 'Auditoría de Sistemas', 5000.00, '2023-03-10', 3);

-- Colaboradores
INSERT INTO Colaborador (nif, nombre, banco, domicilio, telefono, numcuenta) VALUES
('12345678A', 'Juan Perez', 'Banco Santander', 'Calle A 1', '600-111-222', 'ES12345678901234567890'),
('87654321B', 'Maria Lopez', 'BBVA', 'Calle B 2', '600-333-444', 'ES09876543210987654321'),
('11223344C', 'Carlos Ruiz', 'CaixaBank', 'Calle C 3', '600-555-666', 'ES11223344556677889900');

-- Tipo_Pago
INSERT INTO Tipo_Pago (codigo, descripcion) VALUES
(1, 'Nomina'),
(2, 'Factura Servicios'),
(3, 'Reembolso Gastos');

-- Participa
INSERT INTO Participa (codigo_proyecto, nif_colaborador) VALUES
(101, '12345678A'),
(101, '87654321B'),
(102, '87654321B'),
(103, '11223344C');

-- Pagos
INSERT INTO Pago (numpago, concepto, cantidad, fechapago, nif_colaborador, codigo_tipopago) VALUES
(1001, 'Pago Enero', 2000.00, '2023-01-31', '12345678A', 1),
(1002, 'Pago Febrero', 2000.00, '2023-02-28', '12345678A', 1),
(1003, 'Factura Diseño', 1500.00, '2023-02-15', '87654321B', 2),
(1004, 'Viáticos', 300.00, '2023-03-15', '11223344C', 3);
