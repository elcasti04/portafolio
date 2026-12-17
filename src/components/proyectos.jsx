import { createElement } from 'react';
import { FaExternalLinkAlt, FaStore } from 'react-icons/fa';
import './style/proyectos.css';
import { useEffect, useState } from 'react';

export const Proyectos = () => {



const [proyecto, setProyecto] = useState([])
const [loading, setLoading] = useState(true)
const [cargando, setCargando] = useState(2)

const proyectos = [
	{
		nombre: 'Sublime Gracia',
		descripcion: 'Tienda en línea de perfumes con diseño premium y ventas integradas.',
		imagen: '/img/sublimeGracia.png',
		enlace: 'https://sublime-gracia.netlify.app/',
	},
	{
		nombre: 'Roca Firme',
		descripcion: 'Sitio web desarrollado para una comunidad evangélica en Barranquilla',
		imagen: '/img/rocaFirme.png',
		alt: 'Imagen de la pagina web de la comunidad evangélica Roca Firme',
		enlace: 'https://golden-empanada-2ab592.netlify.app/',
	},
	{
		nombre: 'IEJRE San Pedro',
		descripcion: 'Sitio web para nuestra iglesia, con recursos y mensajes.',
		imagen: '/img/jesucristoReyEterno.png',
		alt: 'Imagen de la comunidad de la Iglesia Evangélica Jesucristo Rey Eterno',
		enlace: 'https://jesucristoreyeterno.netlify.app',
	},
	{
		nombre: 'App de escritorio para administración',
		descripcion: 'Aplicación de escritorio para la gestión de inventario y ventas de la empresa Sublime Gracia.',
		imagen: '/img/adminSG.png',
		alt: 'Imagen de la aplicación de escritorio administrativa',
		enlace: null,
	}
]

const proyectosP = [
	{
		nombre: 'Milo J music',
		descripcion: 'Pagina creada para visualizar y escuchar la musica de Milo J',
		imagen: '/img/pMilo.png',
		enlace: 'https://milo-j-music.netlify.app',
	},
	{
		nombre: 'PokeDex',
		descripcion: 'Pagina creada para el consumo de la API de pokemon',
		imagen: '/img/pokemon.jpg',
		enlace: 'https://pokedexapi-aa.netlify.app',
	},
	{
		nombre: 'Latam 45',
		descripcion: 'Proyecto creado para simular la bolsa internacional',
		imagen: '/img/latam45.png',
		enlace: 'https://latam45.netlify.app',
	},
	{
		nombre: 'Concesionario',
		descripcion: 'Proyecto full stack que simula un concesionario web sin compra ni pagos solo viaualizacion y precios',
		imagen: '/img/concesionario.png',
		enlace: 'https://andres-concesionario.netlify.app',
	},
	{
		nombre: 'Notas',
		descripcion: 'Proyecto full stack con registro e inicio de sesion para guardar notas',
		imagen: '/img/pNotas.png',
		enlace: 'https://andres-notas.netlify.app',
	},
	{
		nombre: 'Calculadora',
		descripcion: 'Proyecto de una calculadora online',
		imagen: '/img/pCalc.png',
		enlace: 'https://calculadora-andres.netlify.app',
	},
	{
		nombre: 'Snake Game',
		descripcion: 'Copia del famoso juego de la serpiente',
		imagen: '/img/pSnake.png',
		enlace: 'https://snakegame-andres.netlify.app',
	},
	{
		nombre: 'Tic-tac-toe',
		descripcion: 'Replica del famoso juego tic-tac-toe',
		imagen: '/img/piedra-papel-o-tijeras.png',
		enlace: 'https://tictactoe-andres.netlify.app',
	},
	{
		nombre: 'Tetris',
		descripcion: 'Copia del famoso juego Tetris',
		imagen: '/img/tetris.png',
		enlace: 'https://andres-tetris.netlify.app',
	},
	{
		nombre: 'Calculadora SMA',
		descripcion: 'Aplicación web creada para calcular la nota del final parcial de la universidad de cartagena',
		imagen: '/img/calcSma.png',
		enlace: 'https://calculadora-sma.netlify.app',
	},
	{
		nombre: 'Adivina la palabra',
		descripcion: 'Juego de adivinar la palabra segun la pista dada',
		imagen: '/img/adivinaPalabra.png',
		enlace: 'https://adivinalaspalabras.netlify.app',
	},
	{
		nombre: 'WheateApp',
		descripcion: 'Aplicación creada para visualizar el clima en cualquier zona',
		imagen: '/img/imgW-app.png',
		enlace: 'https://wheaterclima-app.netlify.app',
	},
]

const API_URL = import.meta.env.VITE_API_URL

useEffect(() => {
	try {
		const respuesta = async () => {
			const res = await fetch(`${API_URL}/proyectos`, {
				method: 'GET',
				headers: {
					'Content-Type': 'application/json'
				}
			})

			if(!res.ok){
				throw new Error('Error al obtener los proyectos')
			}

			const datos = await res.json()
			setProyecto(datos)
		}

		respuesta()

	} catch (error) {
		console.error(error)
	} finally {
		setLoading(false)
	}
}, [])


useEffect(() => {
    if (!loading || cargando >= 99) return;

    const temporizador = setTimeout(() => {
        setCargando(prev => prev + 1);
    }, 10);

    return () => clearTimeout(temporizador);
}, [loading, cargando]);

if(loading){
	return (
		<h2>. . .{cargando}%</h2>
	)
}
return (
	<section id="proyectos" className="projects-section">
		<div className="section-container">
			<h2 className="section-title reveal">
				Mis <span>Proyectos</span>
			</h2>
			<hr />
			<h3>Experiencia Laboral</h3>
			<div className="projects-grid">
				{proyectos.map(({ nombre, descripcion, imagen, alt, enlace, Icono }) => (
					<article className="project-card reveal" key={nombre}>
						<div className={`project-image${imagen ? '' : ' is-placeholder'}`}>
							{imagen ? (
								<img src={imagen} alt={alt} loading="lazy" />
							) : (
								<div className="project-image-placeholder" role="img" aria-label="Imagen del proyecto no disponible">
									{createElement(Icono, { 'aria-hidden': true })}
									<span>Imagen no disponible</span>
								</div>
							)}
						</div>
						<div className="project-content">
							<h3>{nombre}</h3>
							<p>{descripcion}</p>
							{enlace ? (
								<a
									className="project-button"
									href={enlace}
									target="_blank"
									rel="noreferrer"
								>
									Ver Proyecto
									<FaExternalLinkAlt aria-hidden="true" />
								</a>
							) : (
								<button
									className="project-button is-unavailable"
									type="button"
									disabled
									aria-disabled="true"
									title="Enlace del proyecto no disponible"
								>
									Ver Proyecto
								</button>
							)}
						</div>
					</article>
				))}
					{proyecto
    					.filter((proyecto) => proyecto.tipo === 'laboral')
    					.map(({ id, nombre, descripcion, img, enlace }) => (
    					    <article className="project-card reveal" key={id}>
    					        <div className={`project-image${img ? '' : ' is-placeholder'}`}>
    					            {img ? (
    					                <img src={img} alt={nombre} loading="lazy" />
    					            ) : (
    					                <div className="project-image-placeholder">
    					                    {createElement(FaStore, { 'aria-hidden': true })}
    					                    <span>Imagen no disponible</span>
    					                </div>
    					            )}
    					        </div>

								
    					        <div className="project-content">
    					            <h3>{nombre}</h3>
    					            <p>{descripcion}</p>

								
    					            {enlace ? (
    					                <a
    					                    className="project-button"
    					                    href={enlace}
    					                    target="_blank"
    					                    rel="noreferrer"
    					                >
    					                    Ver Proyecto
    					                    <FaExternalLinkAlt aria-hidden="true" />
    					                </a>
    					            ) : (
    					                <button
    					                    className="project-button is-unavailable"
    					                    type="button"
    					                    disabled
    					                >
    					                    Ver Proyecto
    					                </button>
    					            )}
    					        </div>
    					    </article>
    					))}
			</div>
			<hr />
			<h3>Proyectos Personales</h3>
				<div className="projects-grid">
				{proyectosP.map(({ nombre, descripcion, imagen, alt, enlace, Icono }) => (
					<article className="project-card reveal" key={nombre}>
						<div className={`project-image${imagen ? '' : ' is-placeholder'}`}>
							{imagen ? (
								<img src={imagen} alt={alt} loading="lazy" />
							) : (
								<div className="project-image-placeholder" role="img" aria-label="Imagen del proyecto no disponible">
									{createElement(Icono || FaStore, { 'aria-hidden': true })}
									<span>Imagen no disponible</span>
								</div>
							)}
						</div>
						<div className="project-content">
							<h3>{nombre}</h3>
							<p>{descripcion}</p>
							{enlace ? (
								<a
									className="project-button"
									href={enlace}
									target="_blank"
									rel="noreferrer"
								>
									Ver Proyecto
									<FaExternalLinkAlt aria-hidden="true" />
								</a>
							) : (
								<button
									className="project-button is-unavailable"
									type="button"
									disabled
									aria-disabled="true"
									title="Enlace del proyecto no disponible"
								>
									Ver Proyecto
								</button>
							)}
						</div>
					</article>
				))}
				{proyecto
    				.filter((proyecto) => proyecto.tipo === 'personal')
    				.map(({ id, nombre, descripcion, img, enlace }) => (
    				    <article className="project-card reveal" key={id}>
    				        <div className={`project-image${img ? '' : ' is-placeholder'}`}>
    				            {img ? (
    				                <img src={img} alt={nombre} loading="lazy" />
    				            ) : (
    				                <div className="project-image-placeholder">
    				                    {createElement(FaStore, { 'aria-hidden': true })}
    				                    <span>Imagen no disponible</span>
    				                </div>
    				            )}
    				        </div>
											
							
    				        <div className="project-content">
    				            <h3>{nombre}</h3>
    				            <p>{descripcion}</p>
											
							
    				            {enlace ? (
    				                <a
    				                    className="project-button"
    				                    href={enlace}
    				                    target="_blank"
    				                    rel="noreferrer"
    				                >
    				                    Ver Proyecto
    				                    <FaExternalLinkAlt aria-hidden="true" />
    				                </a>
    				            ) : (
    				                <button
    				                    className="project-button is-unavailable"
    				                    type="button"
    				                    disabled
    				                >
    				                    Ver Proyecto
    				                </button>
    				            )}
    				        </div>
    				    </article>
    				))}
			</div>
		</div>
	</section>
)}
