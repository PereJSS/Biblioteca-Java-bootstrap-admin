const API_BASE_URL = 'http://localhost:8080/api';

async function requestJson(path, options = {}) {
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        ...options
    };

    const response = await fetch(`${API_BASE_URL}${path}`, config);

    if (!response.ok) {
        let errorDetail = '';
        try {
            const errorBody = await response.json();
            errorDetail = errorBody?.message || JSON.stringify(errorBody);
        } catch (_) {
            errorDetail = response.statusText || 'Error desconocido';
        }
        throw new Error(`HTTP ${response.status}: ${errorDetail}`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

async function fetchAutores() {
    return requestJson('/autores', { method: 'GET' });
}

async function getLibros() {
    return requestJson('/libros', { method: 'GET' });
}

async function saveLibro(libro, libroId = null) {
    const isUpdate = libroId !== null && libroId !== undefined && libroId !== '';
    const path = isUpdate ? `/libros/${libroId}` : '/libros';

    return requestJson(path, {
        method: isUpdate ? 'PUT' : 'POST',
        body: JSON.stringify(libro)
    });
}

async function deleteLibroById(id) {
    return requestJson(`/libros/${id}`, {
        method: 'DELETE'
    });
}

async function getLibroById(id) {
    return requestJson(`/libros/${id}`, { method: 'GET' });
}

async function getCategorias() {
    return requestJson('/libros/categorias', { method: 'GET' });
}