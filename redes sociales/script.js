document.addEventListener('DOMContentLoaded', () => {
    console.log('¡Página de enlaces cargada! ¡Conéctate en mis redes!');

    // Si quisieras añadir un efecto visual al cargar, podrías hacerlo aquí
    // Por ejemplo, que los enlaces aparezcan con un pequeño retraso
    const links = document.querySelectorAll('.social-link');
    links.forEach((link, index) => {
        link.style.opacity = 0; // Oculta los links inicialmente con CSS
        setTimeout(() => {
            link.style.transition = 'opacity 0.5s ease-out, transform 0.1s ease-in-out, box-shadow 0.1s ease-in-out';
            link.style.opacity = 1; // Revela el link
            link.style.transform = 'translateY(0)'; // Si usas translate para el efecto de entrada
        }, index * 100); // Retraso de 100ms entre cada link
    });

    // Asegúrate de añadir en el CSS inicial:
    // .social-link {
    //     opacity: 0;
    //     transform: translateY(20px); /* Opcional: para que suban al aparecer */
    // }
});