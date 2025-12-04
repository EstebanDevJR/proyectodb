# Análisis de Normalización (Hasta 3NF)

Este documento justifica el cumplimiento de las formas normales del modelo relacional diseñado.

## 1. Primera Forma Normal (1NF)
**Reglas:**
*   Todos los atributos son atómicos (no hay grupos repetitivos).
*   Existe una clave primaria única para cada entidad.

**Cumplimiento:**
*   Todas las tablas (`Cliente`, `Proyecto`, `Colaborador`, etc.) tienen una Primary Key definida.
*   Los atributos como `telefono`, `domicilio`, `nombre` contienen valores atómicos y no listas de valores.
*   No existen columnas repetitivas (ej. `proyecto1`, `proyecto2`).

## 2. Segunda Forma Normal (2NF)
**Reglas:**
*   Cumple con 1NF.
*   Todos los atributos no clave dependen totalmente de la clave primaria (no hay dependencias parciales).

**Cumplimiento:**
*   En las tablas con clave primaria simple (`Cliente`, `Proyecto`, `Colaborador`, `Pago`, `Tipo_Pago`), todos los atributos dependen directamente de esa única clave.
*   En la tabla `Participa` (que tiene una clave compuesta `codigo_proyecto` + `nif_colaborador`), no hay atributos adicionales que dependan solo de una parte de la clave. De hecho, es una tabla puramente de relación (aunque podría tener atributos como `fecha_incorporacion`, estos dependerían de *ambas* claves, manteniendo la 2NF).

## 3. Tercera Forma Normal (3NF)
**Reglas:**
*   Cumple con 2NF.
*   No existen dependencias transitivas (un atributo no clave no debe depender de otro atributo no clave).

**Cumplimiento:**
*   **Cliente**: `telefono`, `domicilio`, `razonsocial` dependen solo de `codigocliente`.
*   **Proyecto**: `descripcion`, `cuantia`, `fechainicio` dependen de `codigo`. `codigocliente` es una FK, no una dependencia transitiva de atributos descriptivos.
*   **Colaborador**: `nombre`, `banco`, `numcuenta` dependen de `nif`. Aunque `banco` y `numcuenta` están relacionados, el banco se asocia al colaborador específicamente en este contexto (o podría inferirse de la cuenta, pero aquí se trata como dato del colaborador). No hay atributos ocultos que determinen otros.
*   **Pago**: `cantidad`, `concepto` dependen de `numpago`.

**Conclusión:**
El esquema diseñado cumple con la Tercera Forma Normal, garantizando integridad de datos y minimizando redundancias.
