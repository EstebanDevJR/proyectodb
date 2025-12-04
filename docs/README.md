# Sistema de Gestión de Proyectos

## Descripción
Sistema completo de gestión de proyectos, clientes, colaboradores y pagos desarrollado como proyecto final del curso de Bases de Datos.

## Características Principales
- ✅ Base de datos normalizada hasta 3NF
- ✅ API REST completa con Node.js + Express
- ✅ Frontend interactivo con CRUD completo
- ✅ Consultas SQL complejas con JOINs y agregaciones
- ✅ Gestión de relaciones N:M (Proyectos-Colaboradores)

## Tecnologías Utilizadas
- **Backend:** Node.js, Express, Sequelize ORM
- **Base de Datos:** SQLite
- **Frontend:** HTML5, CSS3, JavaScript Vanilla
- **Diseño:** Minimalista (Blanco y Negro)

## Instalación

### Requisitos Previos
- Node.js v14 o superior
- npm (incluido con Node.js)

### Pasos de Instalación

1. **Clonar o descargar el proyecto**
```bash
cd proye
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Cargar datos de ejemplo (opcional)**
```bash
node src/seed.js
```

4. **Iniciar el servidor**
```bash
npm run dev
```

5. **Abrir en el navegador**
```
http://localhost:3000
```

## Estructura del Proyecto

```
proye/
├── docs/                       # Documentación
│   ├── DICCIONARIO_DATOS.md   # Diccionario de datos completo
│   └── NORMALIZACION.md        # Análisis de normalización
├── public/                     # Frontend
│   ├── index.html              # Interfaz principal
│   ├── style.css               # Estilos
│   └── script.js               # Lógica del cliente
├── src/                        # Backend
│   ├── config/                 # Configuración
│   ├── models/                 # Modelos Sequelize
│   ├── controllers/            # Controladores
│   ├── routes/                 # Rutas API
│   ├── app.js                  # Servidor principal
│   └── seed.js                 # Script de datos
├── database.sql                # Script DDL
├── consultas_avanzadas.sql     # Consultas DML complejas
└── PRESENTACION_PROYECTO.md    # Documento de presentación
```

## Funcionalidades

### CRUD Completo
- **Clientes**: Crear, leer, actualizar, eliminar
- **Proyectos**: Gestión completa + asignación de colaboradores
- **Colaboradores**: Administración de personal
- **Pagos**: Registro de transacciones
- **Tipos de Pago**: Catálogo de conceptos

### Funcionalidades Especiales
- 📊 Dashboard con estadísticas
- 👥 Asignar/Desasignar colaboradores a proyectos
- 💰 Calcular total pagado por colaborador
- 📈 Ver inversión total por proyecto
- 📋 Listar proyectos de un cliente
- 👷 Ver colaboradores de un proyecto
- 💵 Historial de pagos por colaborador

## API REST Endpoints

### Clientes
- `GET /api/clientes` - Listar todos
- `POST /api/clientes` - Crear nuevo
- `GET /api/clientes/:id` - Obtener por ID
- `PUT /api/clientes/:id` - Actualizar
- `DELETE /api/clientes/:id` - Eliminar
- `GET /api/clientes/:id/proyectos` - Proyectos del cliente

### Proyectos
- `GET /api/proyectos` - Listar todos
- `POST /api/proyectos` - Crear nuevo
- `GET /api/proyectos/:id` - Obtener por ID
- `PUT /api/proyectos/:id` - Actualizar
- `DELETE /api/proyectos/:id` - Eliminar
- `GET /api/proyectos/:id/colaboradores` - Colaboradores del proyecto
- `POST /api/proyectos/:id/colaboradores` - Asignar colaborador
- `DELETE /api/proyectos/:id/colaboradores/:nif` - Desasignar colaborador
- `GET /api/proyectos/:id/inversion` - Total invertido

### Colaboradores
- `GET /api/colaboradores` - Listar todos
- `POST /api/colaboradores` - Crear nuevo
- `GET /api/colaboradores/:id` - Obtener por NIF
- `PUT /api/colaboradores/:id` - Actualizar
- `DELETE /api/colaboradores/:id` - Eliminar
- `GET /api/colaboradores/:id/pagos` - Pagos del colaborador
- `GET /api/colaboradores/:id/total-pagado` - Total pagado

### Pagos
- `GET /api/pagos` - Listar todos
- `POST /api/pagos` - Crear nuevo
- `GET /api/pagos/:id` - Obtener por ID
- `PUT /api/pagos/:id` - Actualizar
- `DELETE /api/pagos/:id` - Eliminar

### Tipos de Pago
- `GET /api/tipos-pago` - Listar todos
- `POST /api/tipos-pago` - Crear nuevo
- `GET /api/tipos-pago/:id` - Obtener por ID
- `PUT /api/tipos-pago/:id` - Actualizar
- `DELETE /api/tipos-pago/:id` - Eliminar

## Modelo de Datos

### Entidades Principales
1. **Cliente**: Empresas que contratan proyectos
2. **Proyecto**: Trabajos desarrollados para clientes
3. **Colaborador**: Personal que trabaja en proyectos
4. **Pago**: Transacciones a colaboradores
5. **Tipo_Pago**: Catálogo de conceptos de pago
6. **Participa**: Relación N:M entre Proyectos y Colaboradores

### Relaciones
- Cliente (1:N) Proyecto
- Proyecto (N:M) Colaborador (a través de Participa)
- Colaborador (1:N) Pago
- Tipo_Pago (1:N) Pago

## Normalización
El diseño cumple con la **Tercera Forma Normal (3NF)**:
- ✅ 1NF: Atributos atómicos, sin grupos repetitivos
- ✅ 2NF: Sin dependencias parciales
- ✅ 3NF: Sin dependencias transitivas

Ver análisis completo en `docs/NORMALIZACION.md`

## Consultas SQL Destacadas

### JOIN de 4 tablas
```sql
SELECT 
    CL.razonsocial AS Cliente,
    PR.descripcion AS Proyecto,
    CO.nombre AS Colaborador,
    CO.telefono AS Tel_Colaborador
FROM Cliente CL
JOIN Proyecto PR ON CL.codigocliente = PR.codigocliente
JOIN Participa PA ON PR.codigo = PA.codigo_proyecto
JOIN Colaborador CO ON PA.nif_colaborador = CO.nif;
```

### Agregación con GROUP BY
```sql
SELECT 
    TP.descripcion AS Tipo_Pago,
    COUNT(P.numpago) AS Numero_Pagos,
    SUM(P.cantidad) AS Total_Euros
FROM Tipo_Pago TP
LEFT JOIN Pago P ON TP.codigo = P.codigo_tipopago
GROUP BY TP.descripcion;
```

## Capturas de Pantalla
*(Incluir en la presentación final)*

## Documentación Adicional
- **Diccionario de Datos**: `docs/DICCIONARIO_DATOS.md`
- **Análisis de Normalización**: `docs/NORMALIZACION.md`
- **Consultas Avanzadas**: `consultas_avanzadas.sql`
- **Presentación del Proyecto**: `PRESENTACION_PROYECTO.md`

## Autor
[Tu Nombre]  
Curso: Bases de Datos  
Fecha: Diciembre 2025

## Licencia
Este proyecto es de uso académico.
