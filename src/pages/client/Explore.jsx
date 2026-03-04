import React, { useState, useRef, useEffect } from 'react';
import { Search, Filter, ArrowUpDown, Bookmark, ArrowRight, Sparkles, ArrowUp, AlertCircle, CheckCircle, Loader2, Brain, Users, Zap, Lightbulb, Target, Star, Award, Clock, MapPin, Briefcase, Code, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';
import { SiReact, SiNodedotjs, SiPython, SiDocker, SiTypescript, SiPostgresql, SiAngular, SiVuedotjs, SiDjango, SiFlask, SiOpenjdk, SiSpringboot, SiRuby, SiRubyonrails, SiMongodb, SiMysql, SiKubernetes, SiGraphql, SiNextdotjs } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { ExploreTheAi, GetMatchedResume } from '../../api/explore';
import { MatchResault } from './components/MatchProfile'
import { useNavigate } from "react-router";
import { usePostRequestData, useUpdateRequest } from '../../hook/useClient'
import { useQueryClient } from "@tanstack/react-query";
import { useSocketStore } from '../../store/socketStore'

const Explore = () => {
	const [searchQuery, setSearchQuery] = useState('');
	const [selectedSkills, setSelectedSkills] = useState([]);
	const [bookmarkedCandidates, setBookmarkedCandidates] = useState([]);
	const [isFocused, setIsFocused] = useState(false);
	const [matchedData, setMatchData] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [tipsCollapsed, setTipsCollapsed] = useState(false);
	const [isInfoOpen, setIsInfoOpen] = useState(false);
	const navigate = useNavigate()
	const usePostReq = usePostRequestData();
	const useUpdateReq = useUpdateRequest();
	const queryClient = useQueryClient();
	const send = useSocketStore((s) => s.send)
	const [req_id, setReq_is] = useState()
	// Ref for auto-resizing textarea
	const textareaRef = useRef(null);

	// Character validation constants
	const minLength = 20;
	const maxLength = 300;
	const isValid = searchQuery.length >= minLength && searchQuery.length <= maxLength;
	const isMinimumMet = searchQuery.length >= minLength;

	// Auto-resize textarea effect
	useEffect(() => {
		const textarea = textareaRef.current;
		if (textarea) {
			// Reset height to auto to get the correct scrollHeight
			textarea.style.height = 'auto';
			// Set height to scrollHeight to fit content
			const newHeight = Math.min(Math.max(textarea.scrollHeight, 60), 200); // Min 60px, Max 200px
			textarea.style.height = `${newHeight}px`;
		}
	}, [searchQuery]);

	// Quick tips that appear when writing
	const quickTips = [
		{
			icon: <Target className="w-4 h-4" />,
			title: "Experience Level",
			description: "Specify years of experience needed",
			example: "Looking for a Senior Developer with 5+ years of experience in React and Node.js..."
		},
		{
			icon: <Code className="w-4 h-4" />,
			title: "Technical Skills",
			description: "List specific technologies and tools",
			example: "Must have expertise in TypeScript, GraphQL, and AWS. Experience with Docker and Kubernetes preferred..."
		},
		{
			icon: <Briefcase className="w-4 h-4" />,
			title: "Role Context",
			description: "Describe team size and project type",
			example: "Will lead a team of 3 developers working on e-commerce platform serving 1M+ users..."
		},
		{
			icon: <MapPin className="w-4 h-4" />,
			title: "Work Setup",
			description: "Mention location and remote options",
			example: "Remote-friendly position with quarterly team meetings in San Francisco..."
		}
	];

	const examplePhrases = [
		"Looking for a Senior Full Stack Developer with 5+ years experience...",
		"Seeking a talented Frontend Engineer proficient in React and TypeScript...",
		"Need an experienced DevOps Engineer with Kubernetes and AWS expertise...",
		"Searching for a Backend Developer skilled in Node.js and PostgreSQL..."
	];

	const toggleSkill = (skillName) => {
		setSelectedSkills(prev =>
			prev.includes(skillName)
				? prev.filter(s => s !== skillName)
				: [...prev, skillName]
		);
	};

	const toggleBookmark = (candidateId) => {
		setBookmarkedCandidates(prev =>
			prev.includes(candidateId)
				? prev.filter(id => id !== candidateId)
				: [...prev, candidateId]
		);
	};

	// Helper functions for character validation
	const getCharacterStatus = () => {
		if (searchQuery.length === 0) return 'empty';
		if (searchQuery.length < minLength) return 'too-short';
		if (searchQuery.length > maxLength) return 'too-long';
		return 'valid';
	};

	const getStatusColor = (status) => {
		switch (status) {
			case 'empty': return 'text-gray-400';
			case 'too-short': return 'text-yellow-600';
			case 'too-long': return 'text-red-600';
			case 'valid': return 'text-green-600';
			default: return 'text-gray-400';
		}
	};

	const getBorderColor = (status) => {
		if (!isFocused) return 'border-gray-200';
		switch (status) {
			case 'empty': return 'border-gray-300';
			case 'too-short': return 'border-yellow-400';
			case 'too-long': return 'border-red-400';
			case 'valid': return 'border-primary-500';
			default: return 'border-gray-300';
		}
	};

	const handleSubmite = async () => {
		if (!isValid) {
			console.log('Invalid search query length');
			return;
		}

		try {
			setIsLoading(true);
			setError(null);
			setMatchData(null);

			console.log('this is my input req : ', searchQuery);
			const res = await ExploreTheAi(searchQuery);
			const matched = await GetMatchedResume(res);

			// Simulate minimum loading time for better UX
			await new Promise(resolve => setTimeout(resolve, 2000));

			// setMatchData(matched);
			setMatchData(matched);
			console.log("this is matchdata : ", matched)
			// const shouldShowNoProfilePopup = matchedData === null && ;
			if (!matched) {
				setIsInfoOpen(true)
				return;
			}
			const req = await usePostReq.mutateAsync(searchQuery);
			await useUpdateReq.mutateAsync({ id: req.id, status: 'Completed' })
			const payload = {
				"type": 'search',
				"client_id": req.client.id,
				"request_id": req.id
			}
			setReq_is(req.id)
			console.log("this is payload befor send it to websocker :", payload)
			send(payload)
			// setSearchQuery('');
			// setSelectedSkills([]);
		} catch (err) {
			console.error('API Error:', err);
			setError('Failed to fetch candidates. Please try again.');
		} finally {
			setIsLoading(false);
		}
	};

	const useExampleText = (text) => {
		setSearchQuery(text);
	};

	const appendExampleText = (text) => {
		const newText = searchQuery ? `${searchQuery} ${text}` : text;
		if (newText.length <= maxLength) {
			setSearchQuery(newText);
		}
	};

	const handleTextareaChange = (e) => {
		if (e.target.value.length <= maxLength) {
			setSearchQuery(e.target.value);
		}
	};

	const status = getCharacterStatus();
	// matchfaslt
	const showTips = (isFocused || searchQuery.length > 0) && !tipsCollapsed && !isLoading && !matchedData;
	// const shouldShowNoProfilePopup = matchedData === null && isInfoOpen;

	const handleNoProfileFound = async () => {
		try {
			const res = await usePostReq.mutateAsync(searchQuery);
			console.log("new request addedd succ !!", res);

			setIsInfoOpen(false);
			console.log('here we navigate to another section');
			navigate('/client/dashboard'); // runs only after success + invalidation
		} catch (e) {
			// show error toast; don't navigate
		}
	}
	// console.log("this is the data :", matchedData.experience)
	return (
		<div className="relative w-full mx-auto px-6 py-6 font-[Montserrat]">
			{/* Header */}
			<div className="flex flex-col items-center justify-center text-center mb-12 bg-white p-16 rounded-xl border border-gray-200 shadow-lg">
				<h1 className="text-5xl font-semibold bg-gradient-to-r from-primary-500 to-yellow-500 bg-clip-text text-transparent mb-4">
					Experience the Future of Recruitment
				</h1>
				<p className="text-xl font-bold text-gray-500/50 mb-12">Try our powered AI</p>

				{/* Enhanced Search Bar with Auto-Resizing Textarea */}
				<div className="relative w-full max-w-4xl mx-auto mb-6">
					<div className="relative">
						{/* Icon */}
						<div className="absolute left-4 top-4 flex items-center z-10">
							{isLoading ? (
								<motion.div
									animate={{ rotate: 360 }}
									transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
								>
									<Loader2 className="w-5 h-5 text-primary-500" />
								</motion.div>
							) : (
								<Sparkles className={`w-5 h-5 transition-all duration-300 ${searchQuery.length <= 0 ? 'text-gray-500' : 'text-primary-500'
									}`} />
							)}
						</div>

						{/* Auto-Resizing Textarea Input */}
						<div className="relative">
							{/* <textarea
								ref={textareaRef}
								placeholder="Describe your ideal candidate in detail (minimum 20 characters)"
								value={searchQuery}
								onChange={handleTextareaChange}
								onFocus={() => {
									setIsFocused(true);
									setTipsCollapsed(false); // Reset tips when focusing
								}}
								onBlur={() => setIsFocused(false)}
								disabled={isLoading}
								className={`w-full px-12 py-4 text-lg border-2 ${getBorderColor(status)} rounded-2xl focus:outline-none transition-all duration-300 pr-20 bg-white resize-none leading-relaxed ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
									}`}
								style={{
									minHeight: '60px',
									maxHeight: '200px',
									overflow: 'hidden'
								}}
								onInput={(e) => {
									// Additional auto-resize handling on input
									e.target.style.height = 'auto';
									const newHeight = Math.min(Math.max(e.target.scrollHeight, 60), 200);
									e.target.style.height = `${newHeight}px`;
								}}
							/> */}
							<textarea
								ref={textareaRef}
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value.slice(0, maxLength))}
								onPaste={(e) => {
									const pasted = e.clipboardData.getData('text');
									const newValue = (searchQuery + pasted).slice(0, maxLength);
									setSearchQuery(newValue);
									e.preventDefault();
								}}
								style={{
									minHeight: '60px',
									maxHeight: '200px',
									overflow: 'hidden'
								}}
								readOnly={isLoading} // instead of disabled
								placeholder="Describe your ideal candidate in detail (minimum 20 characters)"
								className={`w-full px-12 py-4 text-lg border-2 ${getBorderColor(status)} rounded-2xl focus:outline-none transition-all duration-300 pr-20 bg-white resize-none leading-relaxed ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
									}`}
								onInput={(e) => {
									// Additional auto-resize handling on input
									e.target.style.height = 'auto';
									const newHeight = Math.min(Math.max(e.target.scrollHeight, 60), 200);
									e.target.style.height = `${newHeight}px`;
								}}
								onFocus={() => {
									setIsFocused(true);
									setTipsCollapsed(false); // Reset tips when focusing
								}}
								onBlur={() => setIsFocused(false)}
							/>


							{/* Character Counter */}
							<div className="absolute bottom-3 right-16 flex items-center gap-2">
								<motion.div
									initial={{ opacity: 0, scale: 0.8 }}
									animate={{ opacity: isFocused || searchQuery.length > 0 ? 1 : 0, scale: 1 }}
									className={`text-xs font-medium transition-all duration-200 ${getStatusColor(status)} bg-white px-2 py-1 rounded-md shadow-sm`}
								>
									{searchQuery.length}/{maxLength}
								</motion.div>

								<AnimatePresence>
									{searchQuery.length > 0 && (
										<motion.div
											initial={{ opacity: 0, scale: 0.5 }}
											animate={{ opacity: 1, scale: 1 }}
											exit={{ opacity: 0, scale: 0.5 }}
										>
											{status === 'valid' && (
												<CheckCircle className="w-3 h-3 text-green-600" />
											)}
											{(status === 'too-short' || status === 'too-long') && (
												<AlertCircle className="w-3 h-3 text-yellow-600" />
											)}
										</motion.div>
									)}
								</AnimatePresence>
							</div>
						</div>

						{/* Enhanced Submit Button */}
						<motion.button
							onClick={() => handleSubmite()}
							disabled={!isValid || isLoading}
							whileHover={isValid && !isLoading ? { scale: 1.05 } : {}}
							whileTap={isValid && !isLoading ? { scale: 0.95 } : {}}
							className={`absolute right-3 top-4 p-3 rounded-full transition-all duration-400 ${!isValid || isLoading
								? 'bg-gray-300 cursor-not-allowed'
								: 'bg-primary-500 hover:bg-primary-600 shadow-lg hover:shadow-xl cursor-pointer transform hover:rotate-12'
								}`}
						>
							{isLoading ? (
								<motion.div
									animate={{ rotate: 360 }}
									transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
								>
									<Loader2 className="w-5 h-5 text-white" />
								</motion.div>
							) : (
								<ArrowUp className={`w-5 h-5 transition-all duration-300 ${!isValid ? 'text-gray-500' : 'text-white'
									} ${isValid ? 'rotate-45' : ''}`} />
							)}
						</motion.button>
					</div>

					{/* Validation Messages */}
					<AnimatePresence>
						{searchQuery.length > 0 && !isLoading && (
							<motion.div
								initial={{ opacity: 0, y: -10 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -10 }}
								className="mt-3 px-4"
							>
								{status === 'too-short' && (
									<div className="flex items-center gap-2 text-sm text-yellow-600">
										<AlertCircle className="w-4 h-4" />
										<span>Need at least {minLength - searchQuery.length} more characters</span>
										<div className="flex-1 bg-gray-200 rounded-full h-1.5 ml-2">
											<div
												className="bg-yellow-500 h-1.5 rounded-full transition-all duration-300"
												style={{ width: `${(searchQuery.length / minLength) * 100}%` }}
											></div>
										</div>
									</div>
								)}

								{status === 'too-long' && (
									<div className="flex items-center gap-2 text-sm text-red-600">
										<AlertCircle className="w-4 h-4" />
										<span>Too long! Please reduce by {searchQuery.length - maxLength} characters</span>
									</div>
								)}

								{status === 'valid' && (
									<div className="flex items-center gap-2 text-sm text-green-600">
										<CheckCircle className="w-4 h-4" />
										<span>Perfect! Your description looks great</span>
									</div>
								)}
							</motion.div>
						)}
					</AnimatePresence>

					{/* Contextual Writing Tips */}
					<AnimatePresence>
						{showTips && (
							<motion.div
								initial={{ opacity: 0, y: 10, height: 0 }}
								animate={{ opacity: 1, y: 0, height: 'auto' }}
								exit={{ opacity: 0, y: -10, height: 0 }}
								transition={{ duration: 0.3, ease: "easeOut" }}
								className="mt-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
							>
								{/* Tips Header */}
								<div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
									<div className="flex items-center gap-2">
										<div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-yellow-500 rounded-lg flex items-center justify-center">
											<Lightbulb className="w-4 h-4 text-white" />
										</div>
										<div>
											<h3 className="font-semibold text-gray-800">Writing Tips</h3>
											<p className="text-xs text-gray-500">Click any tip to add it to your description</p>
										</div>
									</div>
									<button
										onClick={() => setTipsCollapsed(true)}
										className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
									>
										<ChevronUp className="w-4 h-4 text-gray-500" />
									</button>
								</div>

								{/* Quick Tips Grid */}
								<div className="p-4">
									<div className="grid md:grid-cols-2 gap-3 mb-4">
										{quickTips.map((tip, index) => (
											<motion.button
												key={index}
												initial={{ opacity: 0, x: -10 }}
												animate={{ opacity: 1, x: 0 }}
												transition={{ delay: index * 0.1 }}
												onClick={() => appendExampleText(tip.example)}
												className="group flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all duration-200 text-left"
											>
												<div className="flex-shrink-0 w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-colors">
													<span className="text-primary-500">{tip.icon}</span>
												</div>
												<div className="min-w-0">
													<h4 className="font-medium text-gray-800 text-sm mb-1">{tip.title}</h4>
													<p className="text-xs text-gray-500 leading-relaxed">{tip.description}</p>
												</div>
											</motion.button>
										))}
									</div>
									<div>
										<h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
											<Star className="w-4 h-4 text-yellow-500" />
											Quick Starters
										</h4>
										<div className="grid grid-cols-1 gap-2">
											{examplePhrases.map((phrase, index) => (
												<motion.button
													key={index}
													initial={{ opacity: 0, y: 5 }}
													animate={{ opacity: 1, y: 0 }}
													transition={{ delay: 0.4 + (index * 0.1) }}
													onClick={() => useExampleText(phrase)}
													className="group flex items-center gap-2 p-2 bg-gray-50 rounded-lg hover:bg-primary-50 transition-all duration-200 text-left"
												>
													<ArrowRight className="w-3 h-3 text-gray-400 group-hover:text-primary-500 transition-colors" />
													<span className="text-sm text-gray-600 group-hover:text-primary-600 transition-colors truncate">
														{phrase}
													</span>
												</motion.button>
											))}
										</div>
									</div>
								</div>
							</motion.div>
						)}
					</AnimatePresence>

					{/* Collapsed Tips Indicator */}
					<AnimatePresence>
						{tipsCollapsed && (isFocused || searchQuery.length > 0) && !isLoading && !matchedData && (
							<motion.div
								initial={{ opacity: 0, y: 5 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -5 }}
								className="mt-3 text-center"
							>
								<button
									onClick={() => setTipsCollapsed(false)}
									className="inline-flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:text-primary-500 transition-colors"
								>
									<ChevronDown className="w-4 h-4" />
									Show writing tips
								</button>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>
			<AnimatePresence>
				{isInfoOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-50 flex items-center justify-center"
					>
						{/* Backdrop */}
						<motion.div
							className="absolute inset-0 bg-black/40"
							// onClick={() => setIsInfoOpen(false)}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
						/>
						{/* Modal */}
						<motion.div
							initial={{ y: 20, opacity: 0, scale: 0.98 }}
							animate={{ y: 0, opacity: 1, scale: 1 }}
							exit={{ y: 10, opacity: 0, scale: 0.98 }}
							transition={{ duration: 0.2, ease: 'easeOut' }}
							className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
							onClick={(e) => e.stopPropagation()}
						>
							{/* Header */}
							<div className="flex items-center gap-3 p-5 border-b border-gray-200 bg-gray-50">
								<div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-yellow-500 rounded-xl flex items-center justify-center">
									<AlertCircle className="w-5 h-5 text-white" />
								</div>
								<div>
									<h3 className="text-lg font-semibold text-gray-800">Profile Not Available Yet</h3>
									<p className="text-xs text-gray-500">Thanks for the detailed description</p>
								</div>
							</div>

							{/* Body */}
							<div className="p-5 space-y-3">
								<p className="text-sm text-gray-700">
									No matching profile is available right now. The request is highly specific, so our system needs a little more time to locate a great fit. We’re on it and will provide an update soon.
								</p>
								<div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
									<ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
										<li>Consider adding 1–2 alternative skills or frameworks.</li>
										<li>Include acceptable experience ranges (e.g., 4–6 years).</li>
										{/* <li>Mention flexibility on location/remote if possible.</li> */}
									</ul>
								</div>
							</div>

							{/* Footer */}
							<div className="flex items-center justify-end gap-3 p-4 bg-gray-50 border-t border-gray-200">
								<button
									onClick={() => {
										setIsInfoOpen(false);
										// trigger a retry if desired
										if (isValid && !isLoading) {
											// optional: call handleSubmite();
										}
									}}
									className="px-4 py-2 rounded-xl bg-gradient-to-r from-white to-gray-200 hover:from-gray-200 hover:to-gray-100 text-gray-500 font-semibold transition-colors"
								>
									Try again
								</button>
								<button
									onClick={() =>

										handleNoProfileFound()
									}
									className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold transition-colors"
								>
									Check Your Request!
								</button>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Results Section */}
			<MatchResault matchedData={matchedData} isLoading={isLoading} error={error} req_id={req_id} />
		</div>
	);
};

export default Explore;
