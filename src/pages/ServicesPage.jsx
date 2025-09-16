import React from "react";
import ServicosBanner from "../assets/servicos.jpg";
import facetasresina from "../assets/services/facetasresina.png";
import fechamentodiastema from "../assets/services/fechamentodiastema.png";
import implantologia from "../assets/services/implantologia.png";
import ortodontia from "../assets/services/ortodontia.png";
import preenchimentolabial from "../assets/services/preenchimentolabial.png";
import reabilitacaototal from "../assets/services/reabilitacaototal.png";
import tratamentomultidisciplinar from "../assets/services/tratamentomultidisciplinar.png";

const services = [
	{ title: "Facetas em Resina", image: facetasresina, desc: "Transformação estética do sorriso através de facetas em resina de alta qualidade." },
	{ title: "Fechamento de Diastema", image: fechamentodiastema, desc: "Correção do espaço entre dentes para melhorar a harmonia do sorriso." },
	{ title: "Implantologia", image: implantologia, desc: "Substituição de dentes perdidos com implantes modernos e seguros." },
	{ title: "Ortodontia com Autoligador e Invisíveis", image: ortodontia, desc: "Tratamento ortodôntico inovador e discreto para alinhamento dentário." },
	{ title: "Harmonização Orofacial", image: preenchimentolabial, desc: "Tratamentos estéticos faciais que complementam a saúde oral." },
	{ title: "Reabilitação Total", image: reabilitacaototal, desc: "Planeamento multidisciplinar para restaurar toda a função e estética oral." },
	{ title: "Tratamento Multidisciplinar", image: tratamentomultidisciplinar, desc: "Abordagem integrada para casos complexos, envolvendo várias especialidades." },
	{ title: "Prótese fixa", desc: "Próteses fixas para restabelecer estética e função de forma duradoura." },
	{ title: "Coroas", desc: "Reabilitação de dentes comprometidos com coroas resistentes e estéticas." },
	{ title: "Cerâmicas", desc: "Soluções estéticas em cerâmica para restaurar dentes com naturalidade." },
	{ title: "Dentisteria (Restauração e Facetas em Resina)", desc: "Tratamentos de restauração estética com materiais de alta qualidade." },
	{ title: "Cirurgia Oral", desc: "Procedimentos cirúrgicos orais com segurança e precisão." },
	{ title: "Periodontologia", desc: "Tratamento e prevenção de doenças gengivais e periodontais." },
	{ title: "Endodontia", desc: "Tratamentos de canal para preservação da saúde dentária." },
	{ title: "Medicina Dentária Preventiva", desc: "Promoção da saúde oral e prevenção de doenças dentárias." },
	{ title: "Odontopediatria", desc: "Cuidados especializados em saúde oral infantil." },
	{ title: "Oclusão e Tratamento das Desarmonias de ATM", desc: "Diagnóstico e tratamento de problemas relacionados com a articulação temporomandibular." },
];

export default function ServicesPage() {
	return (
		<div>
			{/* banner */}
			<section
				style={{
					height: "60vh",
					backgroundImage: `url(${ServicosBanner})`,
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
				<h1 style={{ fontSize: "3rem", margin: 0 }}>Os Nossos Serviços</h1>
			</section>

			{/* serviços */}
			<div style={{ padding: "0 2rem", maxWidth: "1300px", margin: "0 auto" }}>
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
						gap: "2.5rem",
						marginBottom: "4rem",
					}}
				>
					{services.map((service, index) => (
						<div
							key={index}
							style={{
								background: "#e7e7e7",
								borderRadius: "16px",
								boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
								padding: "1.5rem",
								textAlign: "center",
								cursor: "default",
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
							<h3
								style={{
									color: "#7a1c1c",
									fontSize: "1.5rem",
									fontWeight: "600",
									marginBottom: service.image ? "1rem" : "0.5rem",
								}}
							>
								{service.title}
							</h3>

							{service.image && (
								<img
									src={service.image}
									alt={service.title}
									style={{
										width: "100%",
										maxHeight: "400px",
										objectFit: "contain",
										borderRadius: "12px",
										marginBottom: "1rem",
									}}
								/>
							)}

							{service.desc && <p style={{ color: "#333", fontSize: "1rem", lineHeight: 1.6 }}>{service.desc}</p>}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
