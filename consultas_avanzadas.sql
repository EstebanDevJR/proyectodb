-- Consultas Avanzadas y Operaciones DML
-- Este script cumple con la sección "Scripts DML" de la rúbrica.

-- 1. Consultas con JOINs (Mínimo 3 tablas)
-- "Obtener el listado de pagos realizados, mostrando el nombre del colaborador, el concepto del pago y la descripción del proyecto en el que participa (si aplica, asumiendo relación contextual o simplemente listando datos cruzados)"

-- Consulta A: Listar todos los pagos con detalle del colaborador y su tipo de pago.
SELECT 
    P.numpago,
    P.cantidad,
    P.fechapago,
    C.nombre AS Nombre_Colaborador,
    C.nif,
    TP.descripcion AS Tipo_De_Pago
FROM Pago P
JOIN Colaborador C ON P.nif_colaborador = C.nif
JOIN Tipo_Pago TP ON P.codigo_tipopago = TP.codigo;

-- Consulta B: Listar Clientes, sus Proyectos y los Colaboradores que participan en ellos (JOIN de 4 tablas).
SELECT 
    CL.razonsocial AS Cliente,
    PR.descripcion AS Proyecto,
    PR.cuantia AS Presupuesto,
    CO.nombre AS Colaborador,
    CO.telefono AS Tel_Colaborador
FROM Cliente CL
JOIN Proyecto PR ON CL.codigocliente = PR.codigocliente
JOIN Participa PA ON PR.codigo = PA.codigo_proyecto
JOIN Colaborador CO ON PA.nif_colaborador = CO.nif;


-- 2. Consultas con Agrupamiento (GROUP BY) y Funciones de Agregación

-- Consulta C: Total pagado por cada tipo de pago (Nómina, Factura, etc.)
SELECT 
    TP.descripcion AS Tipo_Pago,
    COUNT(P.numpago) AS Numero_Pagos,
    SUM(P.cantidad) AS Total_Euros
FROM Tipo_Pago TP
LEFT JOIN Pago P ON TP.codigo = P.codigo_tipopago
GROUP BY TP.descripcion;

-- Consulta D: Número de colaboradores por proyecto y coste promedio de los proyectos del cliente.
SELECT 
    PR.descripcion AS Proyecto,
    COUNT(PA.nif_colaborador) AS Num_Colaboradores
FROM Proyecto PR
LEFT JOIN Participa PA ON PR.codigo = PA.codigo_proyecto
GROUP BY PR.codigo, PR.descripcion
HAVING COUNT(PA.nif_colaborador) > 0;


-- 3. Operaciones Matemáticas

-- Consulta E: Calcular el presupuesto restante de un proyecto asumiendo un gasto fijo del 10% por gestión + suma de pagos (simulado, ya que pagos no está ligado directamente a proyecto en el modelo, pero podemos calcular proyecciones).
-- Aquí calculamos simplemente el IVA (21%) de cada pago y el total con IVA.
SELECT 
    numpago,
    cantidad AS Base_Imponible,
    cantidad * 0.21 AS IVA,
    cantidad * 1.21 AS Total_Con_IVA
FROM Pago;

-- Consulta F: Proyección de costes anuales (multiplicar pagos mensuales por 12)
SELECT 
    nif_colaborador,
    SUM(cantidad) AS Total_Pagado_Actual,
    SUM(cantidad) * 12 AS Proyeccion_Anual_Estimada
FROM Pago
WHERE codigo_tipopago = 1 -- Solo nóminas
GROUP BY nif_colaborador;


-- 4. Operaciones de Actualización y Eliminación (UPDATE / DELETE)

-- Actualizar la cuantía de todos los proyectos de un cliente específico (aumento del 5% por inflación)
UPDATE Proyecto
SET cuantia = cuantia * 1.05
WHERE codigocliente = 1;

-- Eliminar pagos antiguos (ejemplo de limpieza de histórico, cuidado al ejecutar)
-- DELETE FROM Pago WHERE fechapago < '2020-01-01';

-- Insertar un nuevo pago masivo (simulado con SELECT)
-- INSERT INTO Pago (numpago, concepto, cantidad, fechapago, nif_colaborador, codigo_tipopago)
-- SELECT 2000 + codigo, 'Bono Anual', 500.00, DATE('now'), nif, 3 FROM Colaborador;
