import { createElement } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import './style/footer.css';

const socialLinks = [
	{
		label: 'GitHub',
		href: 'https://github.com/elcasti04',
		Icon: FaGithub,
	},
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/andres-castro-b64271255/',
		Icon: FaLinkedin,
	},
	{
		label: 'Correo electrónico',
		href: 'mailto:andresppemma@gmail.com',
		Icon: FaEnvelope,
	},
];

export const Footer = () => (
	<footer className="site-footer">
		<div className="footer-content">
			<div className="footer-socials" aria-label="Redes y contacto">
				{socialLinks.map(({ label, href, Icon }) => (
					<a
						key={label}
						href={href}
						aria-label={label}
						target={href.startsWith('http') ? '_blank' : undefined}
						rel={href.startsWith('http') ? 'noreferrer' : undefined}
					>
						{createElement(Icon, { 'aria-hidden': true })}
					</a>
				))}
			</div>
			<span className="footer-divider" aria-hidden="true" />
			<p className="footer-thanks">Gracias por visitar mi portafolio</p>
			<span className="footer-divider" aria-hidden="true" />
			<p className="footer-location">
				<FaMapMarkerAlt aria-hidden="true" />
				San Pedro(Sucre), Colombia
			</p>
		</div>
		<p className="footer-copy">© 2026 Andrés Castro</p>
	</footer>
);
