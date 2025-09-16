import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export default function AppointmentModal({ isOpen, onClose }) {
	const [formData, setFormData] = useState({
		nome: "",
		email: "",
		telemovel: "",
		mensagem: "",
	});
	const [loading, setLoading] = useState(false);

	if (!isOpen) return null;

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const validateEmail = (email) => {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return re.test(email);
	};

	const validateTelemovel = (number) => {
		const re = /^\d{9}$/;
		return re.test(number);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!formData.nome.trim()) {
			alert("O nome é obrigatório.");
			return;
		}

		if (!formData.telemovel.trim()) {
			alert("O número de telemóvel é obrigatório.");
			return;
		}

		if (!validateTelemovel(formData.telemovel)) {
			alert("O número de telemóvel deve ter exatamente 9 dígitos e conter apenas números.");
			return;
		}

		if (formData.email && !validateEmail(formData.email)) {
			alert("O email não é válido. Deve conter '@' e um domínio com ponto final.");
			return;
		}

		setLoading(true);

		const templateParams = {
			nome: formData.nome,
			email: formData.email || "Não fornecido",
			telemovel: formData.telemovel,
			mensagem: formData.mensagem || "Sem mensagem",
			date: new Date().toLocaleString("pt-PT"),
		};

		try {
			const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
			const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
			const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

			emailjs.init(PUBLIC_KEY);

			const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
			console.log("EmailJS result:", result);

			alert("Pedido enviado com sucesso! Entraremos em contacto.");
			setFormData({ nome: "", email: "", telemovel: "", mensagem: "" });
			onClose();
		} catch (err) {
			console.error("Erro ao enviar via EmailJS:", err);
			alert("Ocorreu um erro ao enviar o pedido. Tenta novamente mais tarde.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div
			style={{
				position: "fixed",
				top: 0,
				left: 0,
				width: "100%",
				height: "100%",
				backgroundColor: "rgba(0,0,0,0.5)",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				zIndex: 1000,
			}}
		>
			<div
				style={{
					backgroundColor: "#fff",
					padding: "30px",
					borderRadius: "8px",
					width: "400px",
					maxWidth: "90%",
				}}
			>
				<h2 style={{ marginBottom: "20px", color: "#7a1c1c" }}>Agendar Consulta</h2>
				<form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
					<input name="nome" type="text" placeholder="Nome" value={formData.nome} onChange={handleChange} required style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} />
					<input name="email" type="email" placeholder="Email (opcional)" value={formData.email} onChange={handleChange} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} />
					<input name="telemovel" type="text" placeholder="Número de Telemóvel" value={formData.telemovel} onChange={handleChange} required style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} />
					<textarea name="mensagem" placeholder="Mensagem (opcional)" value={formData.mensagem} onChange={handleChange} rows="4" style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} />
					<div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
						<button
							type="button"
							onClick={onClose}
							style={{
								padding: "8px 12px",
								borderRadius: "5px",
								border: "none",
								cursor: "pointer",
								backgroundColor: "#ccc",
								color: "#333",
							}}
						>
							Cancelar
						</button>
						<button
							type="submit"
							disabled={loading}
							style={{
								padding: "8px 12px",
								borderRadius: "5px",
								border: "none",
								cursor: loading ? "not-allowed" : "pointer",
								backgroundColor: "#7a1c1c",
								color: "#fff",
								transition: "all 0.3s ease",
								transform: "scale(1)",
							}}
							onMouseEnter={(e) => {
								if (!loading) {
									e.currentTarget.style.transform = "scale(1.05)";
									e.currentTarget.style.backgroundColor = "#a69166";
								}
							}}
							onMouseLeave={(e) => {
								if (!loading) {
									e.currentTarget.style.transform = "scale(1)";
									e.currentTarget.style.backgroundColor = "#7a1c1c";
								}
							}}
						>
							{loading ? "Enviando..." : "Enviar"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
