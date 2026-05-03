function escapeHtml(value) {
    const text = String(value ?? '');
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getCategoriaFiltro() {
    const params = new URLSearchParams(window.location.search);
    const categoria = params.get('categoria');
    return categoria ? categoria.trim() : '';
}

function getAutorIdFiltro() {
    const params = new URLSearchParams(window.location.search);
    const autorId = params.get('autorId');
    return autorId ? autorId.trim() : '';
}

async function listarLibros() {
    const tablaBody = document.getElementById('tablaLibros');
    if (!tablaBody) {
        return;
    }

    try {
        const categoriaFiltro = getCategoriaFiltro();
        const libros = await getLibros();
        const autorIdFiltro = getAutorIdFiltro();

        const librosFiltrados = (Array.isArray(libros) ? libros : []).filter(libro => {
            const coincideCategoria = categoriaFiltro
                ? (libro.categoria || '').toLowerCase() === categoriaFiltro.toLowerCase()
                : true;

            const coincideAutor = autorIdFiltro
                ? String(libro.autor?.id || '') === autorIdFiltro
                : true;

            return coincideCategoria && coincideAutor;
        });

        if (!Array.isArray(librosFiltrados) || librosFiltrados.length === 0) {
            tablaBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No hay libros para mostrar.</td></tr>`;
            return;
        }

        let html = '';
        librosFiltrados.forEach(libro => {
            html += `<tr>
                        <td>${escapeHtml(libro.titulo)}</td>
                        <td>${escapeHtml(libro.categoria)}</td>
                        <td>${escapeHtml(libro.autor?.nombre || 'Sin autor')}</td>
                        <td>${libro.disponible ? 'si' : 'no'}</td>
                        <td>
                            <a href="#" onclick="editLibro(${libro.id}); return false;" class="btn btn-primary btn-icon-split">
                                <span class="text">Editar</span>
                            </a>
                            <a href="#" onclick="deleteLibro(${libro.id}); return false;" class="btn btn-danger btn-icon-split">
                                <span class="text">Eliminar</span>
                            </a>
                        </td>
                    </tr>`;
        });

        tablaBody.innerHTML = html;
    } catch (error) {
        console.error('Error al listar libros:', error);
        tablaBody.innerHTML = `<tr><td colspan="5" class="text-center text-danger">No se pudieron cargar los libros.</td></tr>`;
    }
}

async function deleteLibro(id) {
    let confirmacion = confirm('¿Estás seguro de que deseas eliminar este libro?');
    if (!confirmacion) {
        return;
    }

    try {
        await deleteLibroById(id);
        await listarLibros();
    } catch (error) {
        console.error('Error al eliminar libro:', error);
        alert('No se pudo eliminar el libro. Revisa el servidor e intenta de nuevo.');
    }
}

async function editLibro(id) {
    window.location.href = `gestionar-libros.html?id=${id}`;
}

async function listarCategorias() {
    let container = document.getElementById('categoria-container');
    if (!container) {
        return;
    }

    try {
        let categorias = await getCategorias();
        const categoriaActiva = getCategoriaFiltro();
        container.innerHTML = '';

        if (!Array.isArray(categorias)) {
            console.error('La respuesta de categorias no es un array:', categorias);
            container.innerHTML = '<span class="text-muted">No hay categorias disponibles.</span>';
            return;
        }

        const categoriasNormalizadas = categorias
            .map(item => typeof item === 'string' ? item : (item?.nombre || item?.categoria || ''))
            .filter(Boolean);

        const botonTodas = `<div class="text-right" style ="display: inline-block; margin-right: 8px; margin-bottom: 8px;">
            <a href="tables.html" class="btn ${!categoriaActiva ? 'btn-success' : 'btn-outline-primary'} btn-icon-split d-flex btn-margin">
                <span class="text">Todas</span>
            </a>
        </div>`;
        container.innerHTML += botonTodas;

        categoriasNormalizadas.forEach(categoria => {
            const isActive = categoriaActiva.toLowerCase() === categoria.toLowerCase();
            let buttonHtml=
            `<div class="text-right" style ="display: inline-block; margin-right: 8px; margin-bottom: 8px;">
                <a href="tables.html?categoria=${encodeURIComponent(categoria)}" class="btn ${isActive ? 'btn-success' : 'btn-primary'} btn-icon-split d-flex btn-margin">
                    <span class="text">${escapeHtml(categoria)}</span>
                </a>
            </div>`;
            container.innerHTML += buttonHtml;
        });
    } catch (error) {
        console.error('Error al listar categorias:', error);
        container.innerHTML = '<span class="text-danger">No se pudieron cargar las categorias.</span>';
    }
}



window.addEventListener('DOMContentLoaded', () => {
    listarLibros();
    listarCategorias();
});
    