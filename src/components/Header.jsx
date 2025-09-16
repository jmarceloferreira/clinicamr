import React from "react";
import logo from "../assets/logo.jpg";
import Nav from "./Nav";

export default function Header({ onAgendarClick }) {
	return (
		<header
			style={{
				display: "flex",
				flexWrap: "wrap",
				alignItems: "center",
				justifyContent: "space-between",
				padding: "1rem 2rem",
				position: "sticky",
				top: 0,
				zIndex: 100,
				backgroundColor: "#e7e7e7",
				gap: "1rem",
			}}
		>
			<a href="/" style={{ flex: "1 1 auto" }}>
				<img src={logo} alt="Clínica Dentária Margarida Ribeiro" style={{ height: "60px", maxWidth: "100%", objectFit: "contain" }} />
			</a>

			<Nav />

			<div style={{ flex: "1 1 auto", display: "flex", justifyContent: "flex-end" }}>
				<button
					onClick={onAgendarClick}
					style={{
						backgroundColor: "#7a1c1c",
						color: "#e7e7e7",
						fontFamily: "'Montserrat', system-ui, Avenir, Helvetica, Arial, sans-serif",
						fontWeight: "bold",
						padding: "10px 20px",
						borderRadius: "5px",
						border: "none",
						cursor: "pointer",
						fontSize: "1rem",
						transition: "all 0.25s ease",
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.backgroundColor = "#a69166";
						e.currentTarget.style.transform = "scale(1.05)";
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.backgroundColor = "#7a1c1c";
						e.currentTarget.style.transform = "scale(1)";
					}}
				>
					Agendar Consulta
				</button>
			</div>
		</header>
	);
}
