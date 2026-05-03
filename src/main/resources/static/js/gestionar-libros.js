async function cargarAutores() {
    let select = document.getElementById('listaAutores');
    if (!select) {
        return;
    }

    try {
        let autores = await fetchAutores();
        select.innerHTML = '';

        if (!Array.isArray(autores) || autores.length === 0) {
            let option = document.createElement('option');
            option.value = '';
            option.textContent = 'Sin autores disponibles';
            select.appendChild(option);
            return;
        }

        autores.forEach(autor => {
            let option = document.createElement('option');
            option.value = autor.id;
            option.textContent = autor.nombre;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar autores:', error);
        select.innerHTML = '<option value="">Error cargando autores</option>';
    }
}



function clickCreate(){
    const titulo = (document.getElementById('txtTitulo')?.value || '').trim();
    const categoria = (document.getElementById('txtCategoria')?.value || '').trim();
    const disponibleRaw = (document.getElementById('txtDisponible')?.value || document.getElementById('txtDisponibilidad')?.value || '').trim().toLowerCase();
    const autorId = document.getElementById('listaAutores')?.value;

    if (!titulo || !categoria || !autorId) {
        alert('Titulo, categoria y autor son obligatorios.');
        return;
    }

    if (disponibleRaw !== 'si' && disponibleRaw !== 'no') {
        alert('La disponibilidad debe ser "si" o "no".');
        return;
    }

    let libro = {
        "titulo": titulo,
        "categoria": categoria,
        "disponible": disponibleRaw === 'si',
        "autor": {
            "id": Number(autorId)
    }

};

    const id = getLibroId();
    saveLibro(libro, id)
        .then(() => {
            alert('Libro guardado con exito');
            window.location.href = 'tables.html';
        })
        .catch(error => {
            console.error('Error al guardar libro:', error);
            alert('No se pudo guardar el libro. Verifica los datos e intenta de nuevo.');
        });
}

function getLibroId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

async function cargarLibro() {
    let id = getLibroId();
    if (!id) {
        return;
    }

    try {
        let libro = await getLibroById(id);
        document.getElementById('txtTitulo').value = libro.titulo || '';
        document.getElementById('txtCategoria').value = libro.categoria || '';

        const disponibilidadInput = document.getElementById('txtDisponible') || document.getElementById('txtDisponibilidad');
        if (disponibilidadInput) {
            disponibilidadInput.value = libro.disponible ? 'si' : 'no';
        }

        let autorID = String(libro.autor?.id || '');
        let options = document.getElementById('listaAutores').options;
        for (let i = 0; i < options.length; i++) {
            if (options[i].value === autorID) {
                options[i].selected = true;
                break;
            }
        }
    } catch (error) {
        console.error('Error al cargar libro:', error);
        alert('No se pudo cargar el libro para editar.');
    }
}

function isNew() {
    return !getLibroId();
}

window.addEventListener('DOMContentLoaded', async () => {
    await cargarAutores();
    await cargarLibro();
});

