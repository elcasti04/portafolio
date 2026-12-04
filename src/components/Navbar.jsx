import { createElement, useEffect, useState } from 'react';
import {
	FaBars,
	FaCog,
	FaCode,
	FaDownload,
	FaFolderOpen,
	FaHome,
	FaMoon,
	FaPaperPlane,
	FaSun,
	FaTimes,
} from 'react-icons/fa';
import { descargar } from '../utils/descargar.js';
import './style/navbar.css';

const navItems = [
	{ id: 'inicio', label: 'Inicio', Icon: FaHome },
	{ id: 'habilidades', label: 'Habilidades', Icon: FaCog },
	{ id: 'proyectos', label: 'Proyectos', Icon: FaFolderOpen },
	{ id: 'contacto', label: 'Contacto', Icon: FaPaperPlane },
];

export const NavBar = () => {
	const [menuAbierto, setMenuAbierto] = useState(false);
	const [modoClaro, setModoClaro] = useState(false);
	const [seccionActiva, setSeccionActiva] = useState('inicio');

	useEffect(() => {
		document.body.classList.toggle('light-mode', modoClaro);
	}, [modoClaro]);

	useEffect(() => {
		const sections = navItems
			.map(({ id }) => document.getElementById(id))
			.filter(Boolean);

		if (!('IntersectionObserver' in window)) return undefined;

		const observer = new IntersectionObserver(
			(entries) => {
				const visibleSection = entries.find((entry) => entry.isIntersecting);
				if (visibleSection) setSeccionActiva(visibleSection.target.id);
			},
			{ rootMargin: '-20% 0px -65% 0px', threshold: 0 },
		);

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	const cerrarMenu = () => setMenuAbierto(false);
	const descargarCV = () => {
		descargar();
		cerrarMenu();
	};

	return (
		<header className="site-nav">
			<div className="nav-inner">
				<a className="brand" href="#inicio" onClick={cerrarMenu}>
					<span className="brand-mark" aria-hidden="true">
						<FaCode />
					</span>
					<span className="brand-copy">
						<strong>Andrés Castro</strong>
						<small>Desarrollador Web Full-Stack</small>
					</span>
				</a>

				<button
					className="menu-toggle"
					type="button"
					aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
					aria-expanded={menuAbierto}
					aria-controls="site-menu"
					onClick={() => setMenuAbierto((abierto) => !abierto)}
				>
					{menuAbierto ? <FaTimes /> : <FaBars />}
				</button>

				<div className={`nav-content${menuAbierto ? ' is-open' : ''}`}>
					<nav aria-label="Navegación principal">
						<ul className="nav-menu" id="site-menu">
							{navItems.map(({ id, label, Icon }) => (
								<li key={id}>
									<a
										className={`nav-link${seccionActiva === id ? ' is-active' : ''}`}
										href={`#${id}`}
										aria-current={seccionActiva === id ? 'page' : undefined}
										onClick={() => {
											setSeccionActiva(id);
											cerrarMenu();
										}}
									>
										{createElement(Icon, { 'aria-hidden': true })}
										{label}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<div className="nav-actions">
						<button className="nav-download" type="button" onClick={descargarCV}>
							<FaDownload aria-hidden="true" />
							Descargar CV
						</button>
						<button
							className="theme-toggle"
							type="button"
							aria-label={modoClaro ? 'Activar tema navy' : 'Activar tema claro'}
							onClick={() => setModoClaro((actual) => !actual)}
						>
							{modoClaro ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
						</button>
					</div>
				</div>
			</div>
		</header>
	);
};
