const { sequelize, Cliente, Proyecto, Colaborador, TipoPago, Pago, Participa } = require('./models');

async function seed() {
    try {
        // force: true recrea las tablas (borra los datos anteriores)
        await sequelize.sync({ force: true });
        console.log('Tablas sincronizadas.');

        // Clientes
        await Cliente.bulkCreate([
            { codigocliente: 1, telefono: '555-0101', domicilio: 'Av. Principal 123', razonsocial: 'Tech Solutions SA' },
            { codigocliente: 2, telefono: '555-0102', domicilio: 'Calle Secundaria 456', razonsocial: 'Construcciones Norte' },
            { codigocliente: 3, telefono: '555-0103', domicilio: 'Plaza Central 789', razonsocial: 'Consultora Global' }
        ]);
        console.log('Clientes insertados.');

        // Proyectos
        await Proyecto.bulkCreate([
            { codigo: 101, descripcion: 'Desarrollo Web E-commerce', cuantia: 15000.00, fechainicio: '2023-01-15', codigocliente: 1 },
            { codigo: 102, descripcion: 'App Móvil Gestión', cuantia: 25000.00, fechainicio: '2023-02-01', codigocliente: 1 },
            { codigo: 103, descripcion: 'Auditoría de Sistemas', cuantia: 5000.00, fechainicio: '2023-03-10', codigocliente: 3 }
        ]);
        console.log('Proyectos insertados.');

        // Colaboradores
        await Colaborador.bulkCreate([
            { nif: '12345678A', nombre: 'Juan Perez', banco: 'Banco Santander', domicilio: 'Calle A 1', telefono: '600-111-222', numcuenta: 'ES12345678901234567890' },
            { nif: '87654321B', nombre: 'Maria Lopez', banco: 'BBVA', domicilio: 'Calle B 2', telefono: '600-333-444', numcuenta: 'ES09876543210987654321' },
            { nif: '11223344C', nombre: 'Carlos Ruiz', banco: 'CaixaBank', domicilio: 'Calle C 3', telefono: '600-555-666', numcuenta: 'ES11223344556677889900' }
        ]);
        console.log('Colaboradores insertados.');

        // Tipo_Pago
        await TipoPago.bulkCreate([
            { codigo: 1, descripcion: 'Nomina' },
            { codigo: 2, descripcion: 'Factura Servicios' },
            { codigo: 3, descripcion: 'Reembolso Gastos' }
        ]);
        console.log('Tipos de Pago insertados.');

        // Participa
        await Participa.bulkCreate([
            { codigo_proyecto: 101, nif_colaborador: '12345678A' },
            { codigo_proyecto: 101, nif_colaborador: '87654321B' },
            { codigo_proyecto: 102, nif_colaborador: '87654321B' },
            { codigo_proyecto: 103, nif_colaborador: '11223344C' }
        ]);
        console.log('Participaciones insertadas.');

        // Pagos
        await Pago.bulkCreate([
            { numpago: 1001, concepto: 'Pago Enero', cantidad: 2000.00, fechapago: '2023-01-31', nif_colaborador: '12345678A', codigo_tipopago: 1 },
            { numpago: 1002, concepto: 'Pago Febrero', cantidad: 2000.00, fechapago: '2023-02-28', nif_colaborador: '12345678A', codigo_tipopago: 1 },
            { numpago: 1003, concepto: 'Factura Diseño', cantidad: 1500.00, fechapago: '2023-02-15', nif_colaborador: '87654321B', codigo_tipopago: 2 },
            { numpago: 1004, concepto: 'Viáticos', cantidad: 300.00, fechapago: '2023-03-15', nif_colaborador: '11223344C', codigo_tipopago: 3 }
        ]);
        console.log('Pagos insertados.');

        console.log('¡Datos de ejemplo cargados exitosamente!');
    } catch (error) {
        console.error('Error al insertar datos:', error);
    } finally {
        await sequelize.close();
    }
}

seed();
