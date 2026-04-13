
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = e.target.nombre.value.trim();
    const email = e.target.email.value.trim();
    const telefono = e.target.telefono.value.trim();

    if (!nombre || !email) {
        alert('Nombre y email son obligatorios');
        return;
    }

    try {
        const response = await fetch('/form', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, email, telefono })
        });

        const data = await response.json();

        if (response.ok) {
            alert(data.message);
            e.target.reset();
        } else {
            alert(data.error);
        }
    } catch {
        alert('Error de conexión');
    }
});
