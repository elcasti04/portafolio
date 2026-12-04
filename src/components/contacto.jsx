import { createElement, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import './style/contacto.css';

const enlacesContacto = [
	{
		label: 'Email',
		href: 'mailto:andresppemma@gmail.com',
		Icon: FaEnvelope,
	},
	{
		label: 'Teléfono',
		href: 'tel:+573127743932',
		Icon: FaPhone,
	},
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/andres-castro-b64271255/',
		Icon: FaLinkedin,
	},
	{
		label: 'GitHub',
		href: 'https://github.com/elcasti04',
		Icon: FaGithub,
	},
];

export const Contacto = () => {
	const [form, setForm] = useState({ name: '', email: '', message: '' });
	const [mensajeModal, setMensajeModal] = useState('');

	const mostrarMensaje = (mensaje) => {
		setMensajeModal(mensaje);
		const modalElement = document.getElementById('dialogo-mensaje');
		const Modal = window.bootstrap?.Modal;

		if (!modalElement || !Modal) {
			console.error('No se pudo abrir el modal de contacto.');
			return;
		}

		Modal.getOrCreateInstance(modalElement).show();
	};

	const handleChange = (event) => {
		setForm((actual) => ({
			...actual,
			[event.target.name]: event.target.value,
		}));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
			mostrarMensaje('Completa todos los campos antes de enviar el mensaje.');
			return;
		}

		try {
			await emailjs.send(
				'service_4l0rdvp',
				'template_kdtysec',
				form,
				'jxVCfyca7qoNr7htn',
			);
			setForm({ name: '', email: '', message: '' });
			mostrarMensaje('Gracias por escribirme. Pronto responderé tu mensaje.');
		} catch (error) {
			console.error('No se pudo enviar el mensaje de contacto.', error);
			mostrarMensaje('No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.');
		}
	};

	return (
		<section id="contacto" className="contact-section">
			<div className="contact-container">
				<h2 className="section-title reveal">Contacto</h2>
				<ul className="contact-links reveal">
					{enlacesContacto.map(({ label, href, Icon }) => (
						<li key={label}>
							<a
								className="contact-link"
								href={href}
								target={href.startsWith('http') ? '_blank' : undefined}
								rel={href.startsWith('http') ? 'noreferrer' : undefined}
							>
								{createElement(Icon, { 'aria-hidden': true })}
								{label}
							</a>
						</li>
					))}
				</ul>

				<form className="contact-form reveal" onSubmit={handleSubmit}>
					<h3>Ponte en contacto conmigo</h3>
					<p className="availability">Disponible para trabajo remoto</p>
					<label htmlFor="contact-name">Nombre</label>
					<input
						id="contact-name"
						name="name"
						type="text"
						autoComplete="name"
						placeholder="Tu nombre"
						value={form.name}
						onChange={handleChange}
						required
					/>
					<label htmlFor="contact-email">Email</label>
					<input
						id="contact-email"
						name="email"
						type="email"
						autoComplete="email"
						placeholder="tu-email@ejemplo.com"
						value={form.email}
						onChange={handleChange}
						required
					/>
					<label htmlFor="contact-message">Mensaje</label>
					<textarea
						id="contact-message"
						name="message"
						rows="4"
						placeholder="Escribe tu mensaje..."
						value={form.message}
						onChange={handleChange}
						required
					/>
					<button className="contact-submit" type="submit">
						Enviar mensaje
					</button>
				</form>
			</div>

			<div
				className="modal fade"
				id="dialogo-mensaje"
				tabIndex="-1"
				aria-labelledby="dialogo-titulo"
				aria-hidden="true"
			>
				<div className="modal-dialog modal-dialog-centered">
					<div className="modal-content contact-modal">
						<div className="modal-header">
							<h2 className="modal-title" id="dialogo-titulo">Mensaje</h2>
							<button
								type="button"
								className="btn-close"
								data-bs-dismiss="modal"
								aria-label="Cerrar"
							/>
						</div>
						<div className="modal-body">{mensajeModal}</div>
					</div>
				</div>
			</div>
		</section>
	);
};
