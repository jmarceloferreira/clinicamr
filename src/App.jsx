import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AppointmentModal from "./modals/AppointmentModal";
import TeamPage from "./pages/TeamPage";
import HomePage from "./pages/HomePage";
import ScrollToTop from "./layout/ScrollToTop";
import ServicesPage from "./pages/ServicesPage";
import AboutUsPage from "./pages/AboutUsPage";

function Depoimentos() {
	return <h2>Depoimentos</h2>;
}

function Contactos() {
	return <h2>Contactos</h2>;
}

function Agendar() {
	return <h2>Agendar</h2>;
}

function App() {
	const [isModalOpen, setIsModalOpen] = useState(false);

	const openModal = () => setIsModalOpen(true);
	const closeModal = () => setIsModalOpen(false);

	return (
		<Router>
			<ScrollToTop />
			<div className="flex flex-col min-h-screen">
				<Header onAgendarClick={openModal} />

				<main className="flex-grow p-6">
					<Routes>
						<Route path="/" element={<HomePage />} />
						<Route path="/sobre-nos" element={<AboutUsPage />} />
						<Route path="/equipa" element={<TeamPage />} />
						<Route path="/servicos" element={<ServicesPage />} />
						<Route path="/depoimentos" element={<Depoimentos />} />
						<Route path="/contactos" element={<Contactos />} />
						<Route path="/agendar" element={<Agendar />} />
					</Routes>
				</main>

				<Footer />

				<AppointmentModal isOpen={isModalOpen} onClose={closeModal} />
			</div>
		</Router>
	);
}

export default App;
