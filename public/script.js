const API_URL = 'http://localhost:3000/api';

// Navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const target = btn.dataset.target;
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(`${target}-view`).classList.add('active');

        document.getElementById('page-title').textContent = btn.textContent;

        loadData(target);
    });
});

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
});

function loadData(target) {
    if (target === 'dashboard') loadDashboard();
    if (target === 'clientes') loadClientes();
    if (target === 'proyectos') loadProyectosWithFilters();
    if (target === 'colaboradores') loadColaboradoresWithFilters();
    if (target === 'pagos') loadPagosWithFilters();
}

// Fetch Helpers
async function fetchAPI(endpoint) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        return [];
    }
}

async function postAPI(endpoint, data) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
    } catch (error) {
        console.error('Error posting data:', error);
    }
}

async function putAPI(endpoint, data) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
    } catch (error) {
        console.error('Error updating data:', error);
    }
}

async function deleteAPI(endpoint) {
    try {
        await fetch(`${API_URL}${endpoint}`, {
            method: 'DELETE'
        });
    } catch (error) {
        console.error('Error deleting data:', error);
    }
}

// Loaders
async function loadDashboard() {
    const clientes = await fetchAPI('/clientes');
    const proyectos = await fetchAPI('/proyectos');
    const colaboradores = await fetchAPI('/colaboradores');
    const pagos = await fetchAPI('/pagos');

    document.getElementById('total-clientes').textContent = clientes.length;
    document.getElementById('total-proyectos').textContent = proyectos.length;
    document.getElementById('total-colaboradores').textContent = colaboradores.length;
    document.getElementById('total-pagos').textContent = pagos.length;
}

async function loadClientes() {
    const clientes = await fetchAPI('/clientes');
    const tbody = document.querySelector('#clientes-table tbody');
    tbody.innerHTML = '';

    clientes.forEach(c => {
        const tr = document.createElement('tr');
        const dataStr = JSON.stringify(c).replace(/"/g, '&quot;');
        tr.innerHTML = `
            <td>${c.codigocliente}</td>
            <td>${c.razonsocial}</td>
            <td>${c.telefono || '-'}</td>
            <td>${c.domicilio || '-'}</td>
            <td class="actions-cell">
                <button class="btn-small" onclick="verProyectosCliente(${c.codigocliente})">Proyectos</button>
                <button class="btn-small btn-edit" onclick="startEdit('cliente', ${dataStr})">✏️</button>
                <button class="btn-small btn-delete" onclick="deleteItem('clientes', ${c.codigocliente})">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Actions: Delete
async function deleteItem(endpoint, id) {
    if (confirm('¿Estás seguro de que deseas eliminar este registro?')) {
        await deleteAPI(`/${endpoint}/${id}`);
        loadData(endpoint);
    }
}

// Actions: Edit (Setup Modal)
function startEdit(type, data) {
    const modalId = `${type}-modal`;
    const formId = `${type}-form`;
    const form = document.getElementById(formId);

    // Set Edit Mode
    form.dataset.mode = 'edit';
    // Store ID based on type
    if (type === 'cliente') form.dataset.id = data.codigocliente;
    if (type === 'proyecto') form.dataset.id = data.codigo;
    if (type === 'colaborador') form.dataset.id = data.nif;
    if (type === 'pago') form.dataset.id = data.numpago;

    // Fill Form Fields
    Object.keys(data).forEach(key => {
        if (form.elements[key]) {
            form.elements[key].value = data[key];
        }
    });

    // Change Button Text
    form.querySelector('button[type="submit"]').textContent = 'Actualizar';

    openModal(modalId);
}

// Special Actions
async function verProyectosCliente(id) {
    const proyectos = await fetchAPI(`/clientes/${id}/proyectos`);
    const cliente = await fetchAPI(`/clientes/${id}`);

    const detailTitle = document.getElementById('detail-title');
    const detailContent = document.getElementById('detail-content');

    detailTitle.textContent = `Proyectos de ${cliente.razonsocial}`;

    if (proyectos.length === 0) {
        detailContent.innerHTML = '<p style="color: #666;">Este cliente no tiene proyectos asignados.</p>';
    } else {
        let html = '<div class="detail-list">';
        proyectos.forEach(p => {
            html += `
                <div class="detail-item">
                    <h4>${p.descripcion}</h4>
                    <p><strong>Código:</strong> ${p.codigo}</p>
                    <p><strong>Cuantía:</strong> €${parseFloat(p.cuantia).toFixed(2)}</p>
                    <p><strong>Fecha Inicio:</strong> ${p.fechainicio || 'No especificada'}</p>
                </div>
            `;
        });
        html += '</div>';
        detailContent.innerHTML = html;
    }

    openModal('detail-modal');
}

async function verColaboradoresProyecto(id) {
    const colaboradores = await fetchAPI(`/proyectos/${id}/colaboradores`);
    const proyecto = await fetchAPI(`/proyectos/${id}`);

    const detailTitle = document.getElementById('detail-title');
    const detailContent = document.getElementById('detail-content');

    detailTitle.textContent = `Colaboradores en: ${proyecto.descripcion}`;

    if (colaboradores.length === 0) {
        detailContent.innerHTML = '<p style="color: #666;">Este proyecto no tiene colaboradores asignados.</p>';
    } else {
        let html = '<div class="detail-list">';
        colaboradores.forEach(c => {
            html += `
                <div class="detail-item">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div>
                            <h4>${c.nombre}</h4>
                            <p><strong>NIF:</strong> ${c.nif}</p>
                            <p><strong>Teléfono:</strong> ${c.telefono || 'No especificado'}</p>
                            <p><strong>Banco:</strong> ${c.banco || 'No especificado'}</p>
                        </div>
                        <button class="btn-small btn-delete" onclick="removeColaboradorFromProyecto(${id}, '${c.nif}')">Quitar</button>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        detailContent.innerHTML = html;
    }

    openModal('detail-modal');
}

async function verInversion(id) {
    const data = await fetchAPI(`/proyectos/${id}/inversion`);
    const proyecto = await fetchAPI(`/proyectos/${id}`);

    const detailTitle = document.getElementById('detail-title');
    const detailContent = document.getElementById('detail-content');

    detailTitle.textContent = 'Inversión del Proyecto';

    detailContent.innerHTML = `
        <div class="detail-list">
            <div class="detail-item">
                <h4>${proyecto.descripcion}</h4>
                <p><strong>Código:</strong> ${proyecto.codigo}</p>
                <p><strong>Cliente:</strong> ${proyecto.codigocliente}</p>
                <p class="highlight-amount"><strong>Total Invertido:</strong> €${parseFloat(data.totalInvertido).toFixed(2)}</p>
            </div>
        </div>
    `;

    openModal('detail-modal');
}

async function verPagosColaborador(nif) {
    const pagos = await fetchAPI(`/colaboradores/${nif}/pagos`);
    const colaborador = await fetchAPI(`/colaboradores/${nif}`);

    const detailTitle = document.getElementById('detail-title');
    const detailContent = document.getElementById('detail-content');

    detailTitle.textContent = `Pagos a ${colaborador.nombre}`;

    if (pagos.length === 0) {
        detailContent.innerHTML = '<p style="color: #666;">Este colaborador no tiene pagos registrados.</p>';
    } else {
        let total = 0;
        let html = '<div class="detail-list">';
        pagos.forEach(p => {
            total += parseFloat(p.cantidad);
            html += `
                <div class="detail-item">
                    <h4>${p.concepto || 'Sin concepto'}</h4>
                    <p><strong>Cantidad:</strong> €${parseFloat(p.cantidad).toFixed(2)}</p>
                    <p><strong>Fecha:</strong> ${p.fechapago || 'No especificada'}</p>
                    <p><strong>Nº Pago:</strong> ${p.numpago}</p>
                </div>
            `;
        });
        html += `<div class="detail-total"><strong>Total:</strong> €${total.toFixed(2)}</div>`;
        html += '</div>';
        detailContent.innerHTML = html;
    }

    openModal('detail-modal');
}

async function verTotalPagado(nif) {
    const data = await fetchAPI(`/colaboradores/${nif}/total-pagado`);
    const colaborador = await fetchAPI(`/colaboradores/${nif}`);

    const detailTitle = document.getElementById('detail-title');
    const detailContent = document.getElementById('detail-content');

    detailTitle.textContent = 'Total Pagado';

    detailContent.innerHTML = `
        <div class="detail-list">
            <div class="detail-item">
                <h4>${colaborador.nombre}</h4>
                <p><strong>NIF:</strong> ${colaborador.nif}</p>
                <p><strong>Banco:</strong> ${colaborador.banco || 'No especificado'}</p>
                <p><strong>Cuenta:</strong> ${colaborador.numcuenta || 'No especificada'}</p>
                <p class="highlight-amount"><strong>Total Pagado:</strong> €${parseFloat(data.totalPagado || 0).toFixed(2)}</p>
            </div>
        </div>
    `;

    openModal('detail-modal');
}

// Modals
function openModal(id) {
    document.getElementById(id).style.display = 'block';
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.style.display = 'none';

    // Reset form when closing
    const form = modal.querySelector('form');
    if (form) {
        form.reset();
        delete form.dataset.mode;
        delete form.dataset.id;
        form.querySelector('button[type="submit"]').textContent = 'Guardar';
    }
}

window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target.id);
    }
}

// Generic Form Handler
async function handleFormSubmit(e, endpoint, loadFunction) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const mode = form.dataset.mode;
    const id = form.dataset.id;

    if (mode === 'edit') {
        await putAPI(`${endpoint}/${id}`, data);
    } else {
        await postAPI(endpoint, data);
    }

    closeModal(form.closest('.modal').id);
    loadFunction();
}

// Form Listeners
document.getElementById('cliente-form').onsubmit = (e) => handleFormSubmit(e, '/clientes', loadClientes);
document.getElementById('proyecto-form').onsubmit = (e) => handleFormSubmit(e, '/proyectos', loadProyectosWithFilters);
document.getElementById('colaborador-form').onsubmit = (e) => handleFormSubmit(e, '/colaboradores', loadColaboradoresWithFilters);
document.getElementById('pago-form').onsubmit = (e) => handleFormSubmit(e, '/pagos', loadPagosWithFilters);

// Add Collaborator to Project
async function openAddColaboradorModal(codigoProyecto) {
    document.getElementById('proyecto-id-hidden').value = codigoProyecto;

    const colaboradores = await fetchAPI('/colaboradores');
    const select = document.getElementById('colaborador-select-for-project');
    select.innerHTML = '<option value="">Seleccionar Colaborador</option>';
    colaboradores.forEach(c => {
        select.innerHTML += `<option value="${c.nif}">${c.nombre} (${c.nif})</option>`;
    });

    openModal('add-colaborador-proyecto-modal');
}

document.getElementById('add-colaborador-proyecto-form').onsubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
        await postAPI(`/proyectos/${data.codigo_proyecto}/colaboradores`, data);
        closeModal('add-colaborador-proyecto-modal');
        alert('Colaborador asignado exitosamente al proyecto');
        loadProyectosWithFilters();
    } catch (error) {
        alert('Error al asignar colaborador. Puede que ya esté asignado.');
    }
};

// Remove Collaborator from Project
async function removeColaboradorFromProyecto(codigoProyecto, nifColaborador) {
    if (confirm('¿Estás seguro de que deseas quitar este colaborador del proyecto?')) {
        try {
            await deleteAPI(`/proyectos/${codigoProyecto}/colaboradores/${nifColaborador}`);
            closeModal('detail-modal');
            alert('Colaborador removido exitosamente del proyecto');
            loadProyectosWithFilters();
        } catch (error) {
            alert('Error al remover colaborador del proyecto');
        }
    }
}
