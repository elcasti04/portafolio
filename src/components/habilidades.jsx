import { createElement } from 'react';
import {
	SiCss,
	SiGithub,
	SiHtml5,
	SiJavascript,
	SiMysql,
	SiBootstrap,
	SiNodedotjs,
	SiPostgresql,
	SiReact,
	SiTypescript,
} from 'react-icons/si';
import './style/habilidades.css';

const habilidades = [
	{ nombre: 'HTML', Icon: SiHtml5 },
	{ nombre: 'CSS', Icon: SiCss },
	{ nombre: 'JavaScript', Icon: SiJavascript },
	{ nombre: 'React', Icon: SiReact },
	{ nombre: 'TypeScript', Icon: SiTypescript },
	{ nombre: 'Node.js', Icon: SiNodedotjs },
	{ nombre: 'Bootstrap', Icon: SiBootstrap },
	{ nombre: 'PostgreSQL', Icon: SiPostgresql },
	{ nombre: 'MySQL', Icon: SiMysql },
	{ nombre: 'GitHub', Icon: SiGithub },
];

export const Habilidades = () => (
	<section id="habilidades" className="skills-section">
		<div className="section-container">
			<h2 className="section-title reveal">
				Mis <span>Habilidades</span>
			</h2>
			<div className="skills-grid reveal">
				{habilidades.map(({ nombre, Icon }) => (
					<article className="skill-card" key={nombre}>
						{createElement(Icon, { className: 'skill-icon', 'aria-hidden': true })}
						<h3>{nombre}</h3>
					</article>
				))}
			</div>
		</div>
	</section>
);
