const correo = document.getElementById('email')
const contraseña = document.getElementById('password')
const form = document.getElementById('loginForm')
const message = document.getElementById('message')
const button = document.getElementById('loginButton')


form.addEventListener('submit', async (e) => {
    e.preventDefault()

    message.textContent = ''
    button.disabled = true
    button.textContent = `Iniciando sesión...`

    try {
        const respuesta = await fetch('http://localhost:9000/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                correo: correo.value,
                contraseña: contraseña.value
            })
        })

        const data = await respuesta.json()

        if(!respuesta.ok) {
            throw new Error(data.message || 'Credenciales incorrectas');
        }

        message.textContent = 'Inicio de sesión exitoso'
        message.style.color = '#4ade80'


        localStorage.setItem('token', data.token);
        
        window.location.href = 'dashboard.html'


    } catch (error) {

        message.textContent = error.message || 'Error al iniciar sesión';
        message.style.color = '#f87171';

    } finally {
        button.disabled = false;
        button.textContent = 'Iniciar sesión';
    }
})