# Diccionario de Datos

Este documento describe la estructura de la base de datos para el proyecto de Gestión de Proyectos.

## 1. Tabla: Cliente
Almacena la información de los clientes que contratan proyectos.

| Atributo | Tipo de Dato | Longitud | Restricciones | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `codigocliente` | INT | - | **PK**, NOT NULL | Identificador único del cliente. |
| `razonsocial` | VARCHAR | 100 | NOT NULL | Nombre o razón social de la empresa cliente. |
| `telefono` | VARCHAR | 20 | - | Número de teléfono de contacto. |
| `domicilio` | VARCHAR | 255 | - | Dirección física del cliente. |

## 2. Tabla: Proyecto
Registra los proyectos desarrollados para los clientes.

| Atributo | Tipo de Dato | Longitud | Restricciones | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `codigo` | INT | - | **PK**, NOT NULL | Identificador único del proyecto. |
| `descripcion` | TEXT | - | - | Descripción detallada del proyecto. |
| `cuantia` | DECIMAL | 10,2 | - | Presupuesto o costo total del proyecto. |
| `fechainicio` | DATE | - | - | Fecha de inicio del proyecto. |
| `codigocliente` | INT | - | **FK** (Ref. Cliente) | Identificador del cliente asociado. |

## 3. Tabla: Colaborador
Contiene los datos de los colaboradores (empleados o freelancers).

| Atributo | Tipo de Dato | Longitud | Restricciones | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `nif` | VARCHAR | 20 | **PK**, NOT NULL | Número de Identificación Fiscal (DNI/NIF). |
| `nombre` | VARCHAR | 100 | NOT NULL | Nombre completo del colaborador. |
| `banco` | VARCHAR | 100 | - | Nombre del banco del colaborador. |
| `numcuenta` | VARCHAR | 50 | - | Número de cuenta bancaria (IBAN). |
| `domicilio` | VARCHAR | 255 | - | Dirección del colaborador. |
| `telefono` | VARCHAR | 20 | - | Teléfono de contacto. |

## 4. Tabla: Tipo_Pago
Catálogo de los diferentes conceptos o tipos de pago.

| Atributo | Tipo de Dato | Longitud | Restricciones | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `codigo` | INT | - | **PK**, NOT NULL | Identificador único del tipo de pago. |
| `descripcion` | VARCHAR | 100 | NOT NULL | Descripción del tipo (ej. Nómina, Factura). |

## 5. Tabla: Participa
Tabla intermedia que gestiona la relación muchos a muchos entre Proyectos y Colaboradores.

| Atributo | Tipo de Dato | Longitud | Restricciones | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `codigo_proyecto` | INT | - | **PK**, **FK** (Ref. Proyecto) | Identificador del proyecto. |
| `nif_colaborador` | VARCHAR | 20 | **PK**, **FK** (Ref. Colaborador) | Identificador del colaborador. |

## 6. Tabla: Pago
Registra los pagos realizados a los colaboradores.

| Atributo | Tipo de Dato | Longitud | Restricciones | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `numpago` | INT | - | **PK**, NOT NULL | Identificador único del pago (secuencial). |
| `concepto` | VARCHAR | 255 | - | Detalle o motivo del pago. |
| `cantidad` | DECIMAL | 10,2 | NOT NULL | Monto monetario del pago. |
| `fechapago` | DATE | - | - | Fecha en la que se realizó el pago. |
| `nif_colaborador` | VARCHAR | 20 | **FK** (Ref. Colaborador) | Colaborador que recibe el pago. |
| `codigo_tipopago` | INT | - | **FK** (Ref. Tipo_Pago) | Clasificación del pago. |
