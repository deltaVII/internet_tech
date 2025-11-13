document.addEventListener('DOMContentLoaded', function() {
    // Создаем табы для переключения между формами
    const authTab = document.querySelector('.auth-tab');
    const tabsHTML = `
        <div class="auth-tabs">
            <button class="auth-tab-btn active" data-form="login-form">Вход</button>
            <button class="auth-tab-btn" data-form="register-form">Регистрация</button>
        </div>
    `;
    authTab.insertAdjacentHTML('afterbegin', tabsHTML);

    // Элементы DOM
    const tabButtons = document.querySelectorAll('.auth-tab-btn');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const forms = document.querySelectorAll('.auth-form');

    // Стили для табов и форм
    const style = document.createElement('style');
    style.textContent = `
        .auth-tabs {
            display: flex;
            margin-bottom: 20px;
            border-bottom: 1px solid #ddd;
        }
        .auth-tab-btn {
            padding: 10px 20px;
            border: none;
            background: none;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            transition: all 0.3s;
        }
        .auth-tab-btn.active {
            border-bottom-color: #007bff;
            color: #007bff;
        }
        .auth-form {
            display: none;
        }
        .auth-form.active {
            display: block;
        }
    `;
    document.head.appendChild(style);

    // Переключение между формами
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const formId = btn.dataset.form;
            
            // Обновляем активные табы
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Показываем/скрываем формы
            forms.forEach(form => form.classList.remove('active'));
            document.getElementById(formId).classList.add('active');
        });
    });

    // Обработка формы логина
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const loginData = {
            login: document.getElementById('login-login').value,
            password: document.getElementById('login-password').value
        };

        try {
            const response = await fetch('/../user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(loginData)
            });

            if (response.ok) {
                const result = await response.json();
                alert('Успешный вход!');
                localStorage.setItem('authToken', result.token);
                window.location.replace("main.html")
            } else {
                alert('Ошибка входа!');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Ошибка сети');
        }
    });

    // Обработка формы регистрации
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const password = document.getElementById('register-password').value;
    const passwordAgain = document.getElementById('register-password-again').value;
    
    // Проверка равенства паролей
    if (password !== passwordAgain) {
        alert('Пароли не совпадают!');
        return;
    }

        const registerData = {
            login: document.getElementById('register-login').value,
            password: document.getElementById('register-password').value,
            is_organisation: document.getElementById('user-type').value === "people" ? false : true
        };


        try {
            const response = await fetch('/../user/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(registerData)
            });

            if (response.ok) {
                alert('Регистрация успешна!');
                tabButtons[0].click();
            } else if (response.status === 409) {
                alert('Логин уже используется');
            } else {
                alert('Ошибка регистрации!');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Ошибка сети');
        }
    });
});

document.getElementById('register-password-again').addEventListener('input', function() {
    const password = document.getElementById('register-password').value;
    const passwordAgain = this.value;
    const submitBtn = document.getElementById('register-form').querySelector('.submit-btn');
    
    if (passwordAgain && password !== passwordAgain) {
        this.style.borderColor = 'red';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.5';
    } else {
        this.style.borderColor = '';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
    }
});

// Также проверяем основное поле пароля
document.getElementById('register-password').addEventListener('input', function() {
    const passwordAgain = document.getElementById('register-password-again').value;
    if (passwordAgain) {
        document.getElementById('register-password-again').dispatchEvent(new Event('input'));
    }
});

