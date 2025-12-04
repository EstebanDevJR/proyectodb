# Sistema de Gestión de Proyectos - Funcionalidad de Filtros

## Filtros Implementados

He agregado funcionalidad de filtrado para mejorar la búsqueda y consulta de datos en el sistema.

### 📊 Proyectos
**Filtros disponibles:**
- **Por Descripción**: Campo de texto para buscar proyectos por su descripción
- **Por Cliente**: Selector desplegable para filtrar proyectos de un cliente específico
- **Botón Limpiar**: Restaura la vista completa

**Cómo usar:**
1. Ve a la sección "Proyectos"
2. Escribe en el campo "Buscar por descripción..." o selecciona un cliente
3. La tabla se filtra automáticamente mientras escribes
4. Haz clic en "Limpiar" para ver todos los proyectos

### 👥 Colaboradores
**Filtros disponibles:**
- **Por Nombre**: Campo de texto para buscar por nombre del colaborador
- **Por NIF**: Campo de texto para buscar por NIF/DNI
- **Botón Limpiar**: Restaura la vista completa

**Cómo usar:**
1. Ve a la sección "Colaboradores"
2. Escribe en cualquiera de los campos de búsqueda
3. Los filtros se aplican en tiempo real
4. Haz clic en "Limpiar" para ver todos

### 💰 Pagos
**Filtros disponibles:**
- **Por Colaborador**: Selector desplegable para ver pagos de un colaborador específico
- **Por Tipo de Pago**: Selector para filtrar por tipo (Nómina, Factura, Reembolso)
- **Botón Limpiar**: Restaura la vista completa

**Cómo usar:**
1. Ve a la sección "Pagos"
2. Selecciona un colaborador y/o tipo de pago
3. La tabla muestra solo los registros que coinciden
4. Haz clic en "Limpiar" para ver todos los pagos

## Archivos Modificados/Creados

1. **`public/index.html`**: Agregados inputs de filtro en cada sección
2. **`public/filters.js`**: Nuevo archivo con toda la lógica de filtrado
3. **`public/style.css`**: Estilos para los campos de filtro

## Notas Técnicas

- Los filtros funcionan en tiempo real (sin necesidad de hacer clic en "Buscar")
- Se pueden combinar múltiples filtros simultáneamente
- Los datos se almacenan en variables globales para filtrado eficiente
- El filtrado es case-insensitive (no distingue mayúsculas/minúsculas)

## Solución de Problemas

Si los filtros no funcionan correctamente:
1. Asegúrate de que el servidor esté corriendo (`npm run dev`)
2. Recarga la página completamente (Ctrl+F5)
3. Verifica que ambos archivos `filters.js` y `script.js` se carguen correctamente
4. Abre la consola del navegador (F12) para ver posibles errores

---

**Nota**: Debido a un problema con la edición del archivo HTML, te recomiendo que recargues la página completamente. Si encuentras problemas, házmelo saber y puedo regenerar los archivos limpios.
