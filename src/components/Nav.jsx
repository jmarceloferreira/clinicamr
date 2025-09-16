import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Nav() {
	const links = [
		{ name: "Início", href: "/" },
		{ name: "Sobre Nós", href: "/sobre-nos" },
		{ name: "Equipa", href: "/equipa" },
		{ name: "Serviços", href: "/servicos" },
		{ name: "Depoimentos", href: "#" },
		{ name: "Contactos", href: "#" },
	];

	const location = useLocation();
	const currentPath = location.pathname;

	const handleScrollToSection = (id, e) => {
		e.preventDefault();
		const section = document.getElementById(id);
		section?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<nav
			style={{
				display: "flex",
				gap: "2rem",
				flexWrap: "wrap",
				justifyContent: "center",
				fontSize: "1rem",
				fontWeight: "bold",
				textAlign: "center",
			}}
		>
			{links.map((link) => {
				const isCurrent = link.href === currentPath;

				if (link.name === "Contactos") {
					return (
						<Link
							key={link.name}
							to={currentPath}
							onClick={(e) => handleScrollToSection("contactos-footer", e)}
							style={{
								color: "#7a1c1c",
								textDecoration: "none",
								position: "relative",
								transition: "color 0.2s",
							}}
							onMouseEnter={(e) => (e.target.style.color = "#a69166")}
							onMouseLeave={(e) => (e.target.style.color = "#7a1c1c")}
						>
							{link.name}
						</Link>
					);
				}

				if (link.name === "Depoimentos") {
					return (
						<Link
							key={link.name}
							to="/?scroll=depoimentos"
							style={{
								color: "#7a1c1c",
								textDecoration: "none",
								position: "relative",
								transition: "color 0.2s",
							}}
							onMouseEnter={(e) => (e.target.style.color = "#a69166")}
							onMouseLeave={(e) => (e.target.style.color = "#7a1c1c")}
						>
							{link.name}
						</Link>
					);
				}

				return (
					<Link
						key={link.name}
						to={link.href}
						style={{
							color: isCurrent ? "#a69166" : "#7a1c1c",
							textDecoration: "none",
							position: "relative",
							transition: "color 0.2s",
						}}
						onMouseEnter={(e) => {
							if (!isCurrent) e.target.style.color = "#a69166";
						}}
						onMouseLeave={(e) => {
							if (!isCurrent) e.target.style.color = "#7a1c1c";
						}}
					>
						{link.name}
						{isCurrent && (
							<span
								style={{
									position: "absolute",
									bottom: "-3px",
									left: 0,
									width: "100%",
									height: "3px",
									backgroundColor: "#a69166",
									borderRadius: "2px",
								}}
							/>
						)}
					</Link>
				);
			})}
		</nav>
	);
}
