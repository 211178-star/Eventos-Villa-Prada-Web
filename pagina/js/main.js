document.addEventListener('DOMContentLoaded', () => {
    console.log('Página de Eventos Villa Prada cargada correctamente.');

    // Ejemplo: Acción al hacer clic en el botón
    const btnWhatsapp = document.querySelector('.btn-whatsapp');
    
    btnWhatsapp.addEventListener('click', (e) => {
        // Aquí podrías agregar analíticas o validaciones antes de ir a WhatsApp
        console.log('El usuario quiere contactar por WhatsApp');
    });
});