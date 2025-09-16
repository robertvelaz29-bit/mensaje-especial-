document.addEventListener('DOMContentLoaded', function () {
    const mensaje = "Eres mi pendeja favorita";
    document.getElementById('mensaje').textContent = mensaje;
    // Animación de rosas flotando
    const rosas = [
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g><circle cx="32" cy="32" r="28" fill="%23ff3366"/><path d="M32 10c8 0 14 6 14 14s-6 14-14 14-14-6-14-14 6-14 14-14z" fill="%23fff" fill-opacity=".2"/><ellipse cx="32" cy="32" rx="18" ry="10" fill="%23fff" fill-opacity=".1"/></g></svg>'
    ];
    function crearRosa() {
        const rosa = document.createElement('img');
        rosa.src = rosas[0];
        rosa.className = 'rosa';
        rosa.style.left = Math.random() * 100 + 'vw';
        rosa.style.animationDuration = (7 + Math.random() * 5) + 's';
        rosa.style.opacity = 0.7 + Math.random() * 0.3;
        document.body.appendChild(rosa);
        setTimeout(() => rosa.remove(), 11000);
    }
    setInterval(crearRosa, 400); // Más rosas
    // Crear más rosas iniciales
    for (let i = 0; i < 15; i++) setTimeout(crearRosa, i * 300);

    // Corazón pequeño debajo del mensaje
    const corazon = document.createElement('img');
    corazon.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M16 29s-13-8.14-13-17A7 7 0 0 1 16 7a7 7 0 0 1 13 5c0 8.86-13 17-13 17z" fill="%23ff2222"/></svg>';
    corazon.alt = 'corazón';
    corazon.id = 'corazon-centro';
    const mensajeElem = document.getElementById('mensaje');
    mensajeElem.insertAdjacentElement('afterend', corazon);
});
