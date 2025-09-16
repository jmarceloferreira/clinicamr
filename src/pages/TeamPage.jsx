import React, { useState } from "react";
import EquipaBanner from "../assets/equipa.jpg";
import DraMargarida from "../assets/team/DraMargarida.jpg";
import DrRenato from "../assets/team/DrRenato.jpg";
import Conceicao from "../assets/team/Conceicao.jpg";
import Alivio from "../assets/team/Alivio.jpg";
import Liliana from "../assets/team/Liliana.jpg";

const teamMembers = {
	clinico: [
		{
			name: "Drª. Margarida Ribeiro",
			role: "Médica Dentista",
			img: DraMargarida,
			desc: "Especialista em ortodontia, implantologia, cirurgia oral, periodontologia e harmonização orofacial.",
		},
		{
			name: "Dr. Renato Pereira",
			role: "Médico Dentista",
			img: DrRenato,
			desc: "Atua em Cirurgia Oral, Prótese Fixa, Implantologia, Medicina Dentária Geral e Dentisteria.",
		},
	],
	staff: [
		{
			name: "Conceição Oliveira",
			role: "Assistente",
			img: Conceicao,
			desc: "Referência em profissionalismo e dedicação, garantindo atenção de excelência.",
		},
		{
			name: "Alívio Ribeiro",
			role: "Assistente",
			img: Alivio,
			desc: "Mais de 20 anos de experiência, destacando-se pelo profissionalismo e cuidado com os pacientes.",
		},
		{
			name: "Liliana Gonçalves",
			role: "Recepcionista",
			img: Liliana,
			desc: "Experiência e dedicação, garantindo conforto e cuidado a cada paciente.",
		},
	],
};

export default function TeamPage() {
	const [activeIndex, setActiveIndex] = useState(null);
	const [activeSection, setActiveSection] = useState(null);

	const handleClick = (section, index) => {
		if (activeSection === section && activeIndex === index) {
			setActiveIndex(null);
			setActiveSection(null);
		} else {
			setActiveIndex(index);
			setActiveSection(section);
		}
	};

	const renderMembers = (members, section) =>
		members.map((member, index) => {
			const isActive = activeSection === section && activeIndex === index;

			return (
				<div
					key={index}
					onClick={() => handleClick(section, index)}
					style={{
						position: "relative",
						width: "100%",
						maxWidth: "400px",
						height: "600px",
						overflow: "hidden",
						borderRadius: "16px",
						cursor: "pointer",
						margin: "0 auto",
						boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
						border: "2px solid transparent",
						transition: "all 0.3s ease",
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.transform = "translateY(-6px)";
						e.currentTarget.style.border = "2px solid #a69166";
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.transform = "translateY(0)";
						e.currentTarget.style.border = "2px solid transparent";
					}}
				>
					<img
						src={member.img}
						alt={member.name}
						style={{
							width: "100%",
							height: "100%",
							objectFit: "cover",
							display: "block",
							filter: isActive ? "brightness(60%)" : "brightness(100%)",
							transition: "0.3s",
						}}
					/>

					{/* nome e role */}
					{!isActive && (
						<div
							style={{
								position: "absolute",
								bottom: "0",
								left: "50%",
								transform: "translateX(-50%)",
								width: "95%",
								background: "rgba(0, 0, 0, 0.25)",
								padding: "1rem",
								textAlign: "center",
								borderBottomLeftRadius: "16px",
								borderBottomRightRadius: "16px",
								color: "#fff",
							}}
						>
							<h3 style={{ margin: 0, fontSize: "1.5rem", fontWeight: "700" }}>{member.name}</h3>
							<p style={{ margin: "0.25rem 0 0", fontSize: "1rem", fontWeight: "500" }}>{member.role}</p>
						</div>
					)}

					{/* descrição */}
					{isActive && (
						<div
							style={{
								position: "absolute",
								top: "50%",
								left: "50%",
								transform: "translate(-50%, -50%)",
								color: "#fff",
								textAlign: "center",
								padding: "1rem 1.5rem",
								fontSize: "1.1rem",
								lineHeight: "1.5",
								borderRadius: "12px",
							}}
						>
							{member.desc}
						</div>
					)}
				</div>
			);
		});

	return (
		<div>
			{/* banner */}
			<section
				style={{
					height: "60vh",
					backgroundImage: `url(${EquipaBanner})`,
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
				<h1 style={{ fontSize: "3rem", margin: 0 }}>A Nossa Equipa</h1>
			</section>

			<div style={{ padding: "0 2rem", maxWidth: "1200px", margin: "0 auto" }}>
				{/* Corpo Clínico */}
				<h2 style={{ color: "#7a1c1c", marginBottom: "1rem", textAlign: "center" }}>Corpo Clínico</h2>
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
						gap: "2rem",
					}}
				>
					{renderMembers(teamMembers.clinico, "clinico")}
				</div>

				{/* Staff */}
				<h2 style={{ color: "#7a1c1c", marginBottom: "1rem", textAlign: "center", marginTop: "3rem" }}>Staff</h2>
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
						gap: "2rem",
						marginBottom: "4rem",
					}}
				>
					{renderMembers(teamMembers.staff, "staff")}
				</div>
			</div>
		</div>
	);
}
