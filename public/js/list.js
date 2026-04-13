
async function cargarContactos() {
    try {
        const response = await fetch('/api/contactos');
        const contactos = await response.json();
        const tbody = document.getElementById('contactosBody');

        contactos.forEach(contacto => {
            const tr = document.createElement('tr');
            [contacto.nombre, contacto.email, contacto.telefono].forEach(value => {
                const td = document.createElement('td');
                td.textContent = value ?? '';
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.log('Error al cargar contactos');
    }
}

cargarContactos();
