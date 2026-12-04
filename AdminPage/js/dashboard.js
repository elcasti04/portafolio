const token = localStorage.getItem('token')
const ul = document.getElementById('ul-opiniones')
const boton = document.getElementById('cerrar-sesion')
const aviso = document.getElementById('aviso')

if(!token){
    window.location.href = 'index.login.html'
}

const traerDatos = async () => {
    try {
            const respuesta = await fetch('http://localhost:9000/usuario/resenas', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            },
        })

        
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const data = await respuesta.json()

        
        console.log(data)
        
        ul.innerHTML = ''
        
        if(data.length === 0){
            aviso.innerText = '❌ No hay reseñas ❌'
        }

        data.forEach((opinion) => {
            const li = document.createElement('li')
            const nombre = document.createElement('h3')
            const calificacion = document.createElement('p')
            const reseña = document.createElement('p')
            const borrar = document.createElement('button')

            
            nombre.innerText = opinion.userName
            reseña.innerText = opinion.cuerpo
            
            const star = '⭐'.repeat(Number(opinion.calificacion))
            
            calificacion.innerText = star
            borrar.innerText = '🗑'

            li.appendChild(nombre)
            li.appendChild(reseña)
            li.appendChild(calificacion)
            li.appendChild(borrar)


            ul.appendChild(li)

            borrar.addEventListener('click', async () => {
                    const respuesta = await fetch(`http://localhost:9000/usuario/resenas/${opinion.id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                })

                const resultado = respuesta.json()
                console.log(resultado)

                traerDatos()
                   
            })


        })


    } catch (error) {
        console.error('Error al traer los datos:', error)
    }
}

boton.addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'index.login.html'
})

traerDatos()