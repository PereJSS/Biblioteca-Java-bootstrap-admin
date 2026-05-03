function escapeHtml(value) {
    const text = String(value ?? '');
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

async function listarAutores() {
    const tablaBody = document.getElementById('tablaAutores');
    if (!tablaBody) {
        return;
    }

    try {
        let autores = await fetchAutores();
        if (!Array.isArray(autores) || autores.length === 0) {
            tablaBody.innerHTML = '<tr><td colspan="3" class="text-center text-muted">No hay autores para mostrar.</td></tr>';
            return;
        }

        let html = '';
        autores.forEach(autor => {
            html += `<tr>
                        <td>${escapeHtml(autor.nombre)}</td>
                        <td>${escapeHtml(autor.pais)}</td>
                        <td>
                            <a href="#" onclick="verLibrosPorAutor(${autor.id}); return false;" class="btn btn-info btn-icon-split">
                                <span class="text">Ver libros</span>
                            </a>
                        </td>
                    </tr>`;
        });

        tablaBody.innerHTML = html;
    } catch (error) {
        console.error('Error al listar autores:', error);
        tablaBody.innerHTML = '<tr><td colspan="3" class="text-center text-danger">No se pudieron cargar los autores.</td></tr>';
    }
}

function verLibrosPorAutor(autorId) {
    window.location.href = `tables.html?autorId=${encodeURIComponent(autorId)}`;
}

window.addEventListener('DOMContentLoaded', () => {
    listarAutores();
});