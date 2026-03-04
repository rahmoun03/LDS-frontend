import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Section from './component/Section';


const AOSApp = () => {
	useEffect(() => {
		AOS.init({ duration: 1000, once: false });
	}, []);

	return (
		<div className="scroll-smooth">
			<Section title="Section 1" bgColor="bg-blue-600" animation="fade-up" />
			<Section title="Section 2" bgColor="bg-red-500" animation="fade-left" />
			<Section title="Section 3" bgColor="bg-green-600" animation="fade-right" />
			<Section title="Section 4" bgColor="bg-purple-700" animation="zoom-in" />
			<Section title="Section 5" bgColor="bg-yellow-600" animation="flip-up" />
		</div>
	);
};

export default AOSApp;

