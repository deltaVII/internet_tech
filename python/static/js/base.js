// Также можно добавить функцию для проверки наличия токена
function isAuthenticated() {
    return !!localStorage.getItem('authToken');
}

// Функция для получения токена
function getAuthToken() {
    return localStorage.getItem('authToken');
}

// Функция для выхода (очистки токена)
function logout() {
    localStorage.removeItem('authToken');
    alert('Вы вышли из системы');
}

document.addEventListener('DOMContentLoaded', function() {
    const authLink = document.getElementById('auth-logout');
    const currentURL = window.location.href; // Динамически получаем текущий URL
    
    // Условие для проверки (замените на вашу реальную логику)
    
    if (isAuthenticated()) {
        // Если пользователь авторизован
        authLink.textContent = 'Выйти';
        authLink.href = currentURL;
        
        // Добавляем обработчик клика
        authLink.addEventListener('click', function(e) {
            // e.preventDefault(); // Предотвращаем стандартный переход
            logout()
        });
    } 

})