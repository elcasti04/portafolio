import { useEffect } from 'react';
import './App.css';
// import { ChatBot } from './components/chatbot';
import { Contacto } from './components/contacto';
import { Estadisticas } from './components/estadisticas';
import { Footer } from './components/Footer';
import { Habilidades } from './components/habilidades';
import { Inicio } from './components/Inicio';
import { NavBar } from './components/Navbar';
import { Opiniones } from './components/opiniones';
import { Proyectos } from './components/proyectos';
import { Certificados } from './components/certificados';


const API_URL = import.meta.env.VITE_API_URL

let visitaRegistrada = false

const registrarVista = async () => {
    if (visitaRegistrada) return;

    visitaRegistrada = true;

    try {
        let visitanteId = localStorage.getItem('visitanteId');

        if (!visitanteId) {
            visitanteId = crypto.randomUUID();
            localStorage.setItem('visitanteId', visitanteId);
        }

        const userAgent = navigator.userAgent;

        let navegador = 'Desconocido';

        if (userAgent.includes('Edg/')) navegador = 'Edge';
        else if (userAgent.includes('Chrome/')) navegador = 'Chrome';
        else if (userAgent.includes('Firefox/')) navegador = 'Firefox';
        else if (userAgent.includes('Safari/')) navegador = 'Safari';

        const dispositivo = /Mobi|Android|iPhone|iPad/i.test(userAgent)
            ? 'Móvil'
            : 'Escritorio';

        await fetch(`${API_URL}/vistas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                pagina: window.location.pathname,
                visitanteId,
                dispositivo,
                navegador,
                referencia: document.referrer || null
            })
        });

    } catch (error) {
        visitaRegistrada = false;
        console.error('Error al registrar visita:', error);
    }
}

function App() {

	useEffect(() => {
    	registrarVista();
	}, []);

	useEffect(() => {
		const elements = document.querySelectorAll('.reveal');
		const showAll = () => elements.forEach((element) => element.classList.add('is-visible'));

		if (
			!('IntersectionObserver' in window) ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			showAll();
			return undefined;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12 },
		);

		elements.forEach((element) => observer.observe(element));
		return () => observer.disconnect();
	}, []);

	return (
		<>
			<NavBar />
			<main className="portfolio-main">
				<Inicio />
				<Habilidades />
				<Proyectos />
				<div className="supporting-sections">
					<Opiniones />
					<Estadisticas />
					<Certificados />
					<Contacto />
				</div>
			</main>
			<Footer />
		</>
	);
}

export default App;
