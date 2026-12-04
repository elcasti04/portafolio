import { useEffect, useState } from "react";
import axios from "axios"
import './style/opiniones.css'
import { FaStar } from "react-icons/fa";


export const Opiniones = () =>{
    const [opiniones, setOpiniones] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const url = import.meta.env.VITE_API_URL
    const [calificacion, setCalificacion] = useState(0)

    useEffect (() => {
        obtenerOpiniones()  
    }, [])
    




const enviarOpinion = async (e) => {
    e.preventDefault();

    const formulario = e.target;

    const datos = {
        userName: formulario.userName.value,
        cuerpo: formulario.cuerpo.value,
        calificacion: Number(calificacion)
    };

    try {
        const respuesta = await fetch(`${url}/opiniones`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje || "Error al enviar la opinión");
        }

        alert("¡Gracias por compartir tu opinión!");

        formulario.reset();
        setCalificacion(0);

        window.location.reload();

    } catch (error) {
        console.error("Error:", error);
        alert(error.message);
    }
};



    const obtenerOpiniones = async () => {
        setLoading(true)
        try {
            const { data } = await axios.get(`${url}/opiniones`)

            setOpiniones(Array.isArray(data) ? data : [])
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

    if(loading) {
        return (
            <section className="opiniones">
                <div className="loading">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="opiniones">
        <h1 className="section-title reveal">Opiniones</h1>

        {error ? (
            <div className="error-opiniones" role="alert">
                <p>No se pudieron cargar las opiniones. Inténtalo de nuevo más tarde.</p>
            </div>
        ) : opiniones.length === 0 ? (
            <div className="sin-opiniones">
                <h2>⚠</h2>
                <p>No hay Reseñas que mostrar por ahora.</p>
            </div>
        ) : (
            <ul className="con-opiniones">
                {opiniones.map((opinion) => (
                        <li key={opinion.id} className="opiniones-lista">
                            <h2>{opinion.userName}</h2>
                            <p>{opinion.cuerpo}</p>
                            <p>{'⭐'.repeat(opinion.calificacion)}</p>  
                        </li>
                    )
                )}
            </ul>
        )}
        
<section className="seccion-opiniones">
    <div className="encabezado-opiniones">
        <span className="etiqueta-opiniones">TU OPINIÓN CUENTA</span>
        <h2>¿Has trabajado conmigo?</h2>
        <p>
            Me gustaría conocer tu experiencia trabajando conmigo.
            Tu opinión me ayuda a seguir creciendo.
        </p>
    </div>

    <form
        onSubmit={enviarOpinion}
        className="form-opiniones"
    >
        <input
            type="text"
            name="userName"
            placeholder="Tu nombre"
            required
        />

        <textarea
            name="cuerpo"
            placeholder="Cuéntame tu experiencia..."
            required
        />

        <div className="calificacion-opiniones">
            <p>¿Cómo calificas mi trabajo?</p>

            <div className="circulos-calificacion">
                {[1, 2, 3, 4, 5].map((numero) => (
                    <button
                        key={numero}
                        type="button"
                        onClick={() => setCalificacion(numero)}
                        className={numero <= calificacion ? "activo" : ""}
                        aria-label={`Calificación ${numero}`}
                        aria-pressed={calificacion === numero}
                    />
                ))}
            </div>

            <span>
                {calificacion > 0
                    ? `${calificacion} de 5 puntos`
                    : "Selecciona una calificación"}
            </span>
        </div>

        <input
            type="hidden"
            name="calificacion"
            value={calificacion}
        />

        <button
            type="submit"
            className="btn-enviar-opinion"
            disabled={calificacion === 0}
        >
            Enviar mi opinión <span>→</span>
        </button>
    </form>
</section>

        </section>
    )
}