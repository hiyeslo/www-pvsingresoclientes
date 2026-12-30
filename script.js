document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const usernameInput = document.getElementById('username');
        const username = usernameInput.value.trim();

        if (!username) {
            showError('Por favor ingresa tu usuario');
            return;
        }

        // Mostrar loading
        const submitButton = loginForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.innerHTML = 'Verificando...';

        // Simular loading y redirigir a access.html
        setTimeout(() => {
            window.location.href = 'access.html';
        }, 1500);
    });

    function showError(message) {
        const errorContainer = document.querySelector('.error');
        if (errorContainer) {
            errorContainer.textContent = message;
        }
    }

    // Limpiar error al escribir
    document.getElementById('username').addEventListener('input', function() {
        const errorContainer = document.querySelector('.error');
        if (errorContainer) {
            errorContainer.textContent = '';
        }
    });
});