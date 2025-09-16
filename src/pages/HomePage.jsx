import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import home1 from "../assets/home/home1.jpg";
import home2 from "../assets/home/home2.jpg";
import home3 from "../assets/home/home3.jpg";
import home4 from "../assets/home/home4.jpg";
import home5 from "../assets/home/home5.jpg";
import AppointmentModal from "../modals/AppointmentModal";

const carouselImages = [home1, home2, home3];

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

export default function HomePage() {
	const location = useLocation();
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isModalOpen, setIsModalOpen] = useState(false);

	useEffect(() => {
		const params = new URLSearchParams(location.search);
		const scrollTo = params.get("scroll");
		if (scrollTo) {
			const section = document.getElementById(scrollTo);
			section?.scrollIntoView({ behavior: "smooth" });
		}
	}, [location.search]);

	useEffect(() => {
		const interval = setInterval(nextSlide, 10000);
		return () => clearInterval(interval);
	}, []);

	const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
	const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

	const openModal = () => setIsModalOpen(true);
	const closeModal = () => setIsModalOpen(false);

	return (
		<div>
			{/* carrossel */}
			<div style={{ position: "relative", width: "100%", height: "90vh", overflow: "hidden" }}>
				<img
					src={carouselImages[currentIndex]}
					alt="current"
					style={{
						width: "100%",
						height: "100%",
						objectFit: "cover",
						display: "block",
						transition: "opacity 1s",
					}}
				/>

				{/* Overlay */}
				<div
					style={{
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						display: "flex",
						flexDirection: "column",
						justifyContent: "center",
						alignItems: "center",
						color: "#fff",
						textAlign: "center",
						background: "rgba(0,0,0,0.25)",
						padding: "0 1rem",
					}}
				>
					<h1 style={{ fontSize: "3rem", margin: 0, textAlign: "center" }}>Margarida Ribeiro Clínica Dentária</h1>
					<p style={{ fontSize: "1.5rem", margin: "1rem 0", textAlign: "center" }}>Excelência em Cuidados Dentários</p>
					<button
						onClick={openModal}
						style={{
							padding: "0.75rem 1.5rem",
							fontSize: "1rem",
							fontWeight: "bold",
							fontFamily: "'Montserrat', system-ui, Avenir, Helvetica, Arial, sans-serif",
							border: "none",
							borderRadius: "5px",
							background: "#7a1c1c",
							color: "#fff",
							cursor: "pointer",
							transition: "all 0.25s ease",
						}}
						onMouseEnter={(e) => {
							e.currentTarget.style.transform = "scale(1.05)";
							e.currentTarget.style.backgroundColor = "#a69166";
						}}
						onMouseLeave={(e) => {
							e.currentTarget.style.transform = "scale(1)";
							e.currentTarget.style.backgroundColor = "#7a1c1c";
						}}
					>
						Agendar Consulta
					</button>
				</div>

				{/* Setas */}
				<button
					onClick={prevSlide}
					style={{
						position: "absolute",
						top: "50%",
						left: "10px",
						transform: "translateY(-50%)",
						fontSize: "2rem",
						color: "#fff",
						background: "transparent",
						border: "none",
						cursor: "pointer",
						zIndex: 3,
					}}
				>
					‹
				</button>
				<button
					onClick={nextSlide}
					style={{
						position: "absolute",
						top: "50%",
						right: "10px",
						transform: "translateY(-50%)",
						fontSize: "2rem",
						color: "#fff",
						background: "transparent",
						border: "none",
						cursor: "pointer",
						zIndex: 3,
					}}
				>
					›
				</button>
			</div>

			{/* sobre nós */}
			<section
				id="sobre-nos"
				style={{
					padding: "6rem 1rem",
					textAlign: "center",
					background: "#fff",
					color: "#333",
				}}
			>
				<h2 style={{ fontSize: "2rem", marginBottom: "2rem", color: "#7a1c1c" }}>Uma Clínica Dentária com História...</h2>

				<div
					style={{
						display: "flex",
						justifyContent: "center",
						flexWrap: "wrap",
						marginBottom: "3rem",
						gap: "3rem",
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
				<Link
					to="/sobre-nos"
					style={{
						padding: "0.75rem 1.5rem",
						fontSize: "1rem",
						border: "none",
						borderRadius: "5px",
						background: "#7a1c1c",
						color: "#fff",
						cursor: "pointer",
						textDecoration: "none",
						transition: "all 0.3s ease",
						display: "inline-block",
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.transform = "scale(1.05)";
						e.currentTarget.style.backgroundColor = "#a69166";
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.transform = "scale(1)";
						e.currentTarget.style.backgroundColor = "#7a1c1c";
					}}
				>
					Saiba Mais
				</Link>
			</section>

			{/* equipa */}
			<section
				style={{
					height: "50vh",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					alignItems: "center",
					backgroundImage: `url(${home5})`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					color: "#fff",
					textAlign: "center",
					padding: "0 1rem",
					backgroundColor: "rgba(0,0,0,0.4)",
					backgroundBlendMode: "darken",
				}}
			>
				<h2 style={{ marginBottom: "1.5rem", fontSize: "2rem" }}>Conheça a Nossa Equipa</h2>
				<Link
					to="/equipa"
					style={{
						padding: "0.75rem 1.5rem",
						fontSize: "1rem",
						border: "none",
						borderRadius: "5px",
						background: "#7a1c1c",
						color: "#fff",
						cursor: "pointer",
						textDecoration: "none",
						transition: "all 0.3s ease",
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.transform = "scale(1.05)";
						e.currentTarget.style.backgroundColor = "#a69166";
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.transform = "scale(1)";
						e.currentTarget.style.backgroundColor = "#7a1c1c";
					}}
				>
					Saiba Mais
				</Link>
			</section>

			{/* serviços */}
			<section
				style={{
					height: "50vh",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					alignItems: "center",
					backgroundImage: `url(${home4})`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					color: "#fff",
					textAlign: "center",
					padding: "0 1rem",
					backgroundColor: "rgba(0,0,0,0.4)",
					backgroundBlendMode: "darken",
				}}
			>
				<h2 style={{ marginBottom: "1.5rem", fontSize: "2rem" }}>Conheça os Nossos Serviços</h2>
				<Link
					to="/servicos"
					style={{
						padding: "0.75rem 1.5rem",
						fontSize: "1rem",
						border: "none",
						borderRadius: "5px",
						background: "#7a1c1c",
						color: "#fff",
						cursor: "pointer",
						textDecoration: "none",
						transition: "all 0.3s ease",
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.transform = "scale(1.05)";
						e.currentTarget.style.backgroundColor = "#a69166";
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.transform = "scale(1)";
						e.currentTarget.style.backgroundColor = "#7a1c1c";
					}}
				>
					Saiba Mais
				</Link>
			</section>

			{/* depoimentos */}
			<section id="depoimentos" className="depoimentos">
				<h2>Depoimentos</h2>
				<div className="depoimentos-container">
					{[
						{ nome: "Paciente anónimo", descricao: "Fui muito bem atendida..." },
						{ nome: "Rui Silva", descricao: "Profissional de primeira qualidade..." },
						{ nome: "José Ferreira", descricao: "Excelente dentista, nada a dizer..." },
						{ nome: "Juliana Machado", descricao: "Excelente! Desde a equipa..." },
					].map((d, i) => (
						<div key={i} className="depoimento-card">
							<strong>{d.nome}</strong>
							<p>{d.descricao}</p>
						</div>
					))}
				</div>
			</section>

			<AppointmentModal isOpen={isModalOpen} onClose={closeModal} />
		</div>
	);
}
