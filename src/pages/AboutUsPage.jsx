import React, { useState, useEffect } from "react";
import aboutImg from "../assets/sobrenos.jpg";

function AnimatedNumber({ target }) {
	const [value, setValue] = useState(0);

	useEffect(() => {
		const duration = 2000;
		const startTime = performance.now();

		function update(currentTime) {
			const progress = Math.min((currentTime - startTime) / duration, 1);
			setValue(Math.floor(progress * target));
			if (progress < 1) requestAnimationFrame(update);
		}

		requestAnimationFrame(update);
	}, [target]);

	return value.toLocaleString("pt-PT");
}

export default function AboutUsPage() {
	return (
		<div>
			{/* banner */}
			<section
				style={{
					height: "60vh",
					backgroundImage: `url(${aboutImg})`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					color: "#fff",
					textAlign: "center",
					padding: "0 1rem",
					backgroundColor: "rgba(0,0,0,0.4)",
					backgroundBlendMode: "darken",
				}}
			>
				<h1 style={{ fontSize: "3rem", margin: 0 }}>A Nossa História</h1>
			</section>

			{/* sobre nos */}
			<section
				style={{
					padding: "5rem 1rem",
					maxWidth: "900px",
					margin: "0 auto",
					textAlign: "center",
				}}
			>
				<p
					style={{
						fontSize: "1.1rem",
						lineHeight: "1.8",
						color: "#444",
						marginBottom: "2rem",
					}}
				>
					Na <strong>Clínica Dentária Margarida Ribeiro</strong>, acreditamos que cada sorriso conta — não só no tratamento, mas desde o primeiro momento, com atenção, escuta e cuidado personalizado.
				</p>
				<p
					style={{
						fontSize: "1.1rem",
						lineHeight: "1.8",
						color: "#444",
						marginBottom: "2rem",
					}}
				>
					Situada em Caldelas, a nossa clínica oferece serviços dentários de excelência, com uma equipa dedicada que trabalha para garantir conforto, segurança e resultados de qualidade.
				</p>
				<p
					style={{
						fontSize: "1.1rem",
						lineHeight: "1.8",
						color: "#444",
					}}
				>
					A Drª. Margarida Ribeiro lidera este espaço com profissionalismo e empatia há mais de 25 anos, valorizando não apenas a saúde oral, mas também a confiança e o bem-estar de cada paciente. Estamos aqui para cuidar do teu sorriso com um serviço que vai além do tratamento: porque para nós importa como te sentes desde que entras pela porta.
				</p>
			</section>

			<h2 style={{ fontSize: "2rem", marginBottom: "2rem", color: "#7a1c1c", textAlign: "center" }}>Uma Clínica Dentária com História...</h2>

			<div
				style={{
					display: "flex",
					justifyContent: "center",
					flexWrap: "wrap",
					marginBottom: "3rem",
					gap: "3rem",
					textAlign: "center",
				}}
			>
				<div>
					<h3 style={{ fontSize: "2.5rem", margin: 0, color: "#a69166" }}>
						+<AnimatedNumber target={25} />
					</h3>
					<p style={{ margin: 0 }}>Anos de Experiência</p>
				</div>
				<div>
					<h3 style={{ fontSize: "2.5rem", margin: 0, color: "#a69166" }}>
						+<AnimatedNumber target={15} />
					</h3>
					<p style={{ margin: 0 }}>Áreas de Intervenção</p>
				</div>
				<div>
					<h3 style={{ fontSize: "2.5rem", margin: 0, color: "#a69166" }}>
						+<AnimatedNumber target={10000} />
					</h3>
					<p style={{ margin: 0 }}>Pacientes Satisfeitos</p>
				</div>
			</div>
		</div>
	);
}
