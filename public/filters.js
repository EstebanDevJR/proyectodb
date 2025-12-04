// Variables globales para almacenar datos
let allProyectos = [];
let allColaboradores = [];
let allPagos = [];

// Modificar loadProyectos para guardar datos y poblar filtros
async function loadProyectosWithFilters() {
    allProyectos = await fetchAPI('/proyectos');
    const clientes = await fetchAPI('/clientes');

    // Poblar filtro de clientes
    const filterSelect = document.getElementById('filter-proyecto-cliente');
    if (filterSelect) {
        filterSelect.innerHTML = '<option value="">Todos los clientes</option>';
        clientes.forEach(c => {
            filterSelect.innerHTML += `<option value="${c.codigocliente}">${c.razonsocial}</option>`;
        });
    }

    // Poblar select del modal
    const modalSelect = document.getElementById('proyecto-cliente-select');
    modalSelect.innerHTML = '<option value="">Seleccionar Cliente</option>';
    clientes.forEach(c => {
        modalSelect.innerHTML += `<option value="${c.codigocliente}">${c.razonsocial}</option>`;
    });

    renderProyectosTable(allProyectos);
}

async function loadColaboradoresWithFilters() {
    allColaboradores = await fetchAPI('/colaboradores');
    renderColaboradoresTable(allColaboradores);
}

async function loadPagosWithFilters() {
    allPagos = await fetchAPI('/pagos');
    const colaboradores = await fetchAPI('/colaboradores');
    const tipos = await fetchAPI('/tipos-pago');

    // Poblar filtros
    const colFilterSelect = document.getElementById('filter-pago-colaborador');
    if (colFilterSelect) {
        colFilterSelect.innerHTML = '<option value="">Todos los colaboradores</option>';
        colaboradores.forEach(c => {
            colFilterSelect.innerHTML += `<option value="${c.nif}">${c.nombre}</option>`;
        });
    }

    const tipoFilterSelect = document.getElementById('filter-pago-tipo');
    if (tipoFilterSelect) {
        tipoFilterSelect.innerHTML = '<option value="">Todos los tipos</option>';
        tipos.forEach(t => {
            tipoFilterSelect.innerHTML += `<option value="${t.codigo}">${t.descripcion}</option>`;
        });
    }

    // Poblar selects del modal
    const colSelect = document.getElementById('pago-colaborador-select');
    colSelect.innerHTML = '<option value="">Seleccionar Colaborador</option>';
    colaboradores.forEach(c => {
        colSelect.innerHTML += `<option value="${c.nif}">${c.nombre}</option>`;
    });

    const tipoSelect = document.getElementById('pago-tipo-select');
    tipoSelect.innerHTML = '<option value="">Seleccionar Tipo Pago</option>';
    tipos.forEach(t => {
        tipoSelect.innerHTML += `<option value="${t.codigo}">${t.descripcion}</option>`;
    });

    renderPagosTable(allPagos);
}

// Funciones de filtrado
function filterProyectos() {
    const descFilter = document.getElementById('filter-proyecto-desc').value.toLowerCase();
    const clienteFilter = document.getElementById('filter-proyecto-cliente').value;

    const filtered = allProyectos.filter(p => {
        const matchDesc = !descFilter || (p.descripcion && p.descripcion.toLowerCase().includes(descFilter));
        const matchCliente = !clienteFilter || p.codigocliente == clienteFilter;
        return matchDesc && matchCliente;
    });

    renderProyectosTable(filtered);
}

function filterColaboradores() {
    const nombreFilter = document.getElementById('filter-colaborador-nombre').value.toLowerCase();
    const nifFilter = document.getElementById('filter-colaborador-nif').value.toLowerCase();

    const filtered = allColaboradores.filter(c => {
        const matchNombre = !nombreFilter || (c.nombre && c.nombre.toLowerCase().includes(nombreFilter));
        const matchNif = !nifFilter || (c.nif && c.nif.toLowerCase().includes(nifFilter));
        return matchNombre && matchNif;
    });

    renderColaboradoresTable(filtered);
}

function filterPagos() {
    const colaboradorFilter = document.getElementById('filter-pago-colaborador').value;
    const tipoFilter = document.getElementById('filter-pago-tipo').value;

    const filtered = allPagos.filter(p => {
        const matchColaborador = !colaboradorFilter || p.nif_colaborador == colaboradorFilter;
        const matchTipo = !tipoFilter || p.codigo_tipopago == tipoFilter;
        return matchColaborador && matchTipo;
    });

    renderPagosTable(filtered);
}

// Funciones para limpiar filtros
function clearProyectoFilters() {
    document.getElementById('filter-proyecto-desc').value = '';
    document.getElementById('filter-proyecto-cliente').value = '';
    renderProyectosTable(allProyectos);
}

function clearColaboradorFilters() {
    document.getElementById('filter-colaborador-nombre').value = '';
    document.getElementById('filter-colaborador-nif').value = '';
    renderColaboradoresTable(allColaboradores);
}

function clearPagoFilters() {
    document.getElementById('filter-pago-colaborador').value = '';
    document.getElementById('filter-pago-tipo').value = '';
    renderPagosTable(allPagos);
}

// Funciones de renderizado
function renderProyectosTable(proyectos) {
    const tbody = document.querySelector('#proyectos-table tbody');
    tbody.innerHTML = '';

    proyectos.forEach(p => {
        const tr = document.createElement('tr');
        const dataStr = JSON.stringify(p).replace(/"/g, '&quot;');
        tr.innerHTML = `
            <td>${p.codigo}</td>
            <td>${p.descripcion}</td>
            <td>${p.cuantia}</td>
            <td>${p.fechainicio}</td>
            <td>${p.codigocliente}</td>
            <td class="actions-cell">
                <button class="btn-small" onclick="verColaboradoresProyecto(${p.codigo})">Colaboradores</button>
                <button class="btn-small" onclick="openAddColaboradorModal(${p.codigo})">+ Colaborador</button>
                <button class="btn-small" onclick="verInversion(${p.codigo})">Inversión</button>
                <button class="btn-small btn-edit" onclick="startEdit('proyecto', ${dataStr})">✏️</button>
                <button class="btn-small btn-delete" onclick="deleteItem('proyectos', ${p.codigo})">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderColaboradoresTable(colaboradores) {
    const tbody = document.querySelector('#colaboradores-table tbody');
    tbody.innerHTML = '';

    colaboradores.forEach(c => {
        const tr = document.createElement('tr');
        const dataStr = JSON.stringify(c).replace(/"/g, '&quot;');
        tr.innerHTML = `
            <td>${c.nif}</td>
            <td>${c.nombre}</td>
            <td>${c.telefono || '-'}</td>
            <td>${c.banco || '-'}</td>
            <td class="actions-cell">
                <button class="btn-small" onclick="verPagosColaborador('${c.nif}')">Pagos</button>
                <button class="btn-small" onclick="verTotalPagado('${c.nif}')">Total</button>
                <button class="btn-small btn-edit" onclick="startEdit('colaborador', ${dataStr})">✏️</button>
                <button class="btn-small btn-delete" onclick="deleteItem('colaboradores', '${c.nif}')">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderPagosTable(pagos) {
    const tbody = document.querySelector('#pagos-table tbody');
    tbody.innerHTML = '';

    pagos.forEach(p => {
        const tr = document.createElement('tr');
        const dataStr = JSON.stringify(p).replace(/"/g, '&quot;');
        tr.innerHTML = `
            <td>${p.numpago}</td>
            <td>${p.concepto || '-'}</td>
            <td>${p.cantidad}</td>
            <td>${p.fechapago || '-'}</td>
            <td>${p.nif_colaborador}</td>
            <td>${p.codigo_tipopago}</td>
            <td class="actions-cell">
                <button class="btn-small btn-edit" onclick="startEdit('pago', ${dataStr})">✏️</button>
                <button class="btn-small btn-delete" onclick="deleteItem('pagos', ${p.numpago})">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Setup event listeners para filtros
window.addEventListener('DOMContentLoaded', () => {
    // Proyecto filters
    const filterProyectoDesc = document.getElementById('filter-proyecto-desc');
    const filterProyectoCliente = document.getElementById('filter-proyecto-cliente');
    if (filterProyectoDesc) filterProyectoDesc.addEventListener('input', filterProyectos);
    if (filterProyectoCliente) filterProyectoCliente.addEventListener('change', filterProyectos);

    // Colaborador filters
    const filterColabNombre = document.getElementById('filter-colaborador-nombre');
    const filterColabNif = document.getElementById('filter-colaborador-nif');
    if (filterColabNombre) filterColabNombre.addEventListener('input', filterColaboradores);
    if (filterColabNif) filterColabNif.addEventListener('input', filterColaboradores);

    // Pago filters
    const filterPagoColab = document.getElementById('filter-pago-colaborador');
    const filterPagoTipo = document.getElementById('filter-pago-tipo');
    if (filterPagoColab) filterPagoColab.addEventListener('change', filterPagos);
    if (filterPagoTipo) filterPagoTipo.addEventListener('change', filterPagos);
});
