import React , {useState, useEffect} from "react";
import { Link } from 'react-router-dom';
import Footer from "@/components/Footer";
import CardSwap, { Card } from '@/components/CardSwap'
import HiveExperience from '@/assets/Logo/HiveExperience.png';



const Home = () => {

	const Header = ({activeHer}) => {
		const navLinks = [
			{ path: '/Services', label: 'Services' },
			{ path: '/about-us', label: 'About Us' },
			{ path: '/career', label: 'Career' },
			{ path: '/Contact', label: 'Contact' },
		];

		return (
			<header className="w-full sticky top-0 z-80 flex flex-col">
				<div className="bg-white w-full flex flex-row justify-between items-center px-8 py-4 shadow-sm">

					{/* Branding */}
					<img src={HiveExperience} alt="" className='h-16'/>


					{/* Navigation Links */}
					<nav className="hidden md:flex flex-row gap-6 font-instrument-sans font-bold text-gray-700">
						{navLinks.map((link, index) => (
							<Link
								key={index}
								to={link.path}
								className={`w-20 flex justify-center items-center ${link.label == activeHer ? "text-[#E84435]" : ''} hover:text-[#E84435]  rounded-md transition-colors duration-200`}
								aria-label={link.label}
							>
								{link.label}
							</Link>
						))}
					</nav>

					{/* Mobile Menu Button */}
					<button
						className="md:hidden text-gray-700 hover:text-[#E84435]  rounded-md transition-colors duration-200"
						aria-label="Open menu"
					>
						☰
					</button>
				</div>
				<div className="hidden md:flex w-full flex-row justify-end items-start px-8">
					<div className="flex flex-row gap-6">
					{navLinks.map((link, index) => (
						<div className={`w-20 h-[2px]  ${ link.label == activeHer ? 'bg-[#E84435] shadow-[#E84435] drop-shadow-lg/50' : ''}`}></div>
					))}
					</div>
				</div>
			</header>
		);
	};

	const Body = () => {
		return (
			<div
				className="h-[calc(100vh-30vh)] relative bg-[#181b06] text-white font-bold" 
				>
					Card stacks have never
					looked so good

					Just look at it go!
				<CardSwap
					cardDistance={60}
					verticalDistance={50}
					delay={5000}
					pauseOnHover={true}
				>
					<Card>
					<h3>Card 1</h3>
					<p>Your content here</p>
					</Card>

					<Card>
					<h3>Card 2</h3>
					<p>Your content here</p>
					</Card>

					<Card>
					<h3>Card 3</h3>
					<p>Your content here</p>
					</Card>
				</CardSwap>
			</div>
		);
	}


	return (
		<div className='overflow-x-hidden'>
			<Header activeHer="Services"/>
			<Body />
			<Footer />
		</div>
	);
}

export default Home;