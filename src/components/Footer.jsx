import React from "react";
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer
			id="contactos-footer"
			style={{
				backgroundColor: "#7a1c1c",
				color: "#e7e7e7",
				padding: "2rem 2rem",
				textAlign: "center",
			}}
		>
			<div
				style={{
					display: "flex",
					flexWrap: "wrap",
					justifyContent: "space-around",
					gap: "2rem",
					marginBottom: "2rem",
				}}
			>
				<div style={{ flex: "1 1 200px", textAlign: "center" }}>
					<h2
						style={{
							color: "#a69166",
							marginBottom: "1rem",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							gap: "8px",
						}}
					>
						<FaPhoneAlt /> Contactos
					</h2>
					<p style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap" }}>
						<span>
							<strong>Telefone:</strong>{" "}
							<a href="tel:+351253578425" style={{ color: "#e7e7e7", textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#bfa14a")} onMouseLeave={(e) => (e.currentTarget.style.color = "#e7e7e7")}>
								253 578 425
							</a>
						</span>
						<span>
							<strong>Telemóvel:</strong>{" "}
							<a href="tel:+351960009645" style={{ color: "#e7e7e7", textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#bfa14a")} onMouseLeave={(e) => (e.currentTarget.style.color = "#e7e7e7")}>
								960 009 645
							</a>
						</span>
					</p>
					<p>
						<small>Chamada com um custo para a rede fixa/móvel nacional.</small>
					</p>
					<p>
						<strong>Email:</strong>{" "}
						<a href="mailto:clinicamr@gmail.com" style={{ color: "#e7e7e7", textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#bfa14a")} onMouseLeave={(e) => (e.currentTarget.style.color = "#e7e7e7")}>
							clinicamr@gmail.com
						</a>
					</p>
				</div>

				<div style={{ flex: "1 1 200px", textAlign: "center", lineHeight: "1.4" }}>
					<h2
						style={{
							color: "#a69166",
							marginBottom: "0.5rem",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							gap: "8px",
						}}
					>
						<FaMapMarkerAlt /> Localização
					</h2>
					<p style={{ marginTop: 0 }}>
						<a href="https://maps.app.goo.gl/oCywjgjP3LZtLz7C8" target="_blank" rel="noopener noreferrer" style={{ color: "#e7e7e7", textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#a69166")} onMouseLeave={(e) => (e.currentTarget.style.color = "#e7e7e7")}>
							Travessa da Alameda 45
							<br />
							Guimarães, Portugal
							<br />
							4805-156 Caldelas
						</a>
					</p>
				</div>

				<div style={{ flex: "1 1 200px", textAlign: "center" }}>
					<h2 style={{ color: "#a69166", marginBottom: "1rem" }}>Siga-nos!</h2>
					<div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
						<a href="https://www.facebook.com/profile.php?id=61568805912504" target="_blank" rel="noopener noreferrer" style={{ color: "#e7e7e7", fontSize: "20px", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#a69166")} onMouseLeave={(e) => (e.currentTarget.style.color = "#e7e7e7")}>
							<FaFacebookF />
						</a>
						<a href="https://www.instagram.com/margaridaribeiroclinica/" target="_blank" rel="noopener noreferrer" style={{ color: "#e7e7e7", fontSize: "20px", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#a69166")} onMouseLeave={(e) => (e.currentTarget.style.color = "#e7e7e7")}>
							<FaInstagram />
						</a>
					</div>
				</div>
			</div>

			<hr style={{ borderTop: "1px solid #a69166", margin: "1.5rem 0" }} />

			<p style={{ fontSize: "0.875rem", textAlign: "center" }}>© {year} Clínica Dentária Margarida Ribeiro. Todos os direitos reservados.</p>
		</footer>
	);
}

export default Footer;
