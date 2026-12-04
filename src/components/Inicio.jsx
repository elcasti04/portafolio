import { FaArrowRight, FaEnvelope } from 'react-icons/fa';
import './style/inicio.css';

export const Inicio = () => (
	<section id="inicio" className="hero-section">
		<div className="hero-container">
			<div className="hero-copy reveal">
				<p className="hero-eyebrow">HOLA, SOY</p>
				<h1>
					Andrés <span>Castro</span>
				</h1>
				<h2>Desarrollador Web Full-Stack</h2>
				<div className="hero-rule" aria-hidden="true" />
				<p className="hero-description">
					Apasionado por la tecnología, el desarrollo de software y la
					resolución de problemas a través del código.
				</p>
				<div className="hero-actions">
					<a className="action-button action-button-primary" href="#proyectos">
						Ver Proyectos
						<FaArrowRight aria-hidden="true" />
					</a>
					<a className="action-button action-button-outline" href="#contacto">
						<FaEnvelope aria-hidden="true" />
						Contáctame
					</a>
				</div>
			</div>

			<div className="hero-visual reveal">
				<div className="portrait-orbit" aria-hidden="true" />
				<figure className="hero-portrait">
					<img
						src="/img/perfil2-recortado.png"
						alt="Andrés Castro"
						fetchPriority="high"
					/>
				</figure>
				<blockquote className="hero-quote">
					“Primero resuelve el problema, después escribe el código”
					<span aria-hidden="true" />
				</blockquote>
			</div>
		</div>

		<svg
			className="hero-wave"
			viewBox="0 0 1440 100"
			preserveAspectRatio="none"
			aria-hidden="true"
		>
			<path
				className="hero-wave-fill"
				d="M0 54 C190 100 316 91 492 60 C690 25 787 4 935 46 C1080 87 1214 94 1440 42 L1440 100 L0 100 Z"
			/>
			<path
				className="hero-wave-line"
				d="M0 54 C190 100 316 91 492 60 C690 25 787 4 935 46 C1080 87 1214 94 1440 42"
			/>
		</svg>
	</section>
);
