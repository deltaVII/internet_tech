        document.addEventListener('DOMContentLoaded', async function() {
            // Переключение между формами авторизации и регистрации
            const tabs = document.querySelectorAll('.auth-tab');
            const forms = document.querySelectorAll('.auth-form');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    const targetTab = this.getAttribute('data-tab');
                    
                    // Обновляем активные табы
                    tabs.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Показываем соответствующую форму
                    forms.forEach(form => {
                        form.classList.remove('active');
                        if (form.id === `${targetTab}-form`) {
                            form.classList.add('active');
                        }
                    });
                });
            });
            
            // Динамическое изменение полей в зависимости от типа пользователя
            const userType = document.getElementById('user-type');
            const peopleField = document.getElementById('people-field');
            const orgField = document.getElementById('org-field');
            
            userType.addEventListener('change', function() {
                if (this.value === 'people') {
                    peopleField.classList.add('active');
                    orgField.classList.remove('active');
                } else {
                    peopleField.classList.remove('active');
                    orgField.classList.add('active');
                }
            });
            
            // Обработка отправки форм
            const loginForm = document.getElementById('login-form');
            const registerForm = document.getElementById('register-form');
            
            loginForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                const login = document.getElementById('login-username').value;
                const password = document.getElementById('login-password').value;
                response = await fetch("login.php", {
                    "method": "POST",
                    "body": `{
                        "login": "${login}",
                        "password": "${password}"
                    }`
                });
                if (response.status === 200)
                {
                    alert(`Вход выполнен!\nЛогин: ${username}`);
                }
                else if (response.status === 401) {
                    alert(`Неверный логин или пароль`);
                }
            });
            
            registerForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                const login = document.getElementById('register-username').value;
                const password = document.getElementById('register-password').value;
                const type = document.getElementById('user-type').value;
                const address = document.getElementById('address').value;
                const name = type === 'people' ? document.getElementById('name').value : '';
                const orgname = type === 'organization' ? document.getElementById('orgname').value : '';
                response = await fetch("register.php", {
                    "method": "POST",
                    "body": `{
                        "login": "${login}",
                        "password": "${password}",
                        "type": "${type}",
                        "address": "${address}",
                        "${type === "people" ? "name" : "orgname"}": "${type === "people" ? name : orgname}"
                    }`
                });
                if (response.status === 200) {
                    alert(`Регистрация завершена!\nЛогин: ${login}\nТип: ${type}\nАдрес: ${address}\n${type === 'people' ? 'Имя: ' + name : 'Название организации: ' + orgname}`);
                }
                else if (response.status === 400) {
                    alert("Регистрация не успешна!");
                }
            });
        });