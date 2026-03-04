import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CandidateForm = ({ open, setOpen }) => {
	const URL = `${window.location.origin}/api/`;
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', password: '', ConfirmPassword: '' });
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState('');

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setMessage('');
		setLoading(true);

		const submitData = { ...formData, role: 'candidate' };
		delete submitData.ConfirmPassword; // Remove ConfirmPassword from submission

		if (formData.password !== formData.ConfirmPassword) {
			setMessage('Passwords do not match.');
			setLoading(false);
			return;
		}

		try {
			const res = await fetch(URL + 'auth/register/', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(submitData),
			});

			const data = await res.json();
			if (res.ok) {
				navigate('/auth/login', {state: {role: 'candidate'}});
			} else {
				setMessage(data.detail || 'Registration failed. Please check your details.');
			}
		} catch (error) {
			setMessage('Failed to connect to the server. Please try again.', URL);
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleAuth = () => {
		// console.log('Redirecting to Google OAuth2...', process.env.GOOGLE_CLIENT_ID);
		
		// const params = new URLSearchParams({
		// 	client_id: '<YOUR_GOOGLE_CLIENT_ID>',
		// 	redirect_uri: 'http://localhost:8000/auth/google/callback/',
		// 	response_type: 'code',
		// 	scope: 'openid email profile',
		// 	access_type: 'offline',
		// 	prompt: 'consent',
		// });

		// window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
	};

	return (
		<div className='w-full h-full text-[14px] flex flex-col justify-center items-start p-4 md:p-10 lg:p-14 xl:28 gap-8'>
			<p className="font-bold text-xl md:text-2xl mt-4">Unleach Your Career Journey with Us</p>
			<form className='w-full flex flex-col items-start gap-3' onSubmit={handleSubmit}>
				<div className='flex w-full gap-3 flex-row justify-between'>
					<div className="flex w-full flex-col gap-2">
						<label className="text-gray-900 font-semibold">First Name:</label>
						<input
							type="text"
							name="first_name"
							value={formData.first_name}
							onChange={handleChange}
							placeholder='Enter your First Name'
							required
							className="w-full rounded-md px-6 py-3 border-1 border-[#D9D9D9]"
						/>
					</div>
					<div className="flex w-full flex-col gap-2">
						<label className="text-gray-900 font-semibold">Last Name:</label>
						<input
							type="text"
							name="last_name"
							value={formData.last_name}
							onChange={handleChange}
							placeholder='Enter your Last Name'
							required
							className="w-full rounded-md px-6 py-3 border-1 border-[#D9D9D9]"
						/>
					</div>
				</div>
				<div className="flex w-full flex-col gap-2">
					<label className="text-gray-900 font-semibold">Email:</label>
					<input
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						placeholder='email@example.com'
						required
						className="w-full rounded-md px-6 py-3 border-1 border-[#D9D9D9]"
					/>
				</div>
				<div className="flex w-full flex-col gap-2">
					<label className="text-gray-900 font-semibold">Password:</label>
					<input
						type="password"
						name="password"
						value={formData.password}
						onChange={handleChange}
						placeholder='Enter Password'
						required
						className="w-full rounded-md px-6 py-3 border-1 border-[#D9D9D9]"
					/>
				</div>
				<div className="flex w-full flex-col gap-2">
					<label className="text-gray-900 font-semibold">Confirm Password:</label>
					<input
						type="password"
						name="ConfirmPassword"
						value={formData.ConfirmPassword}
						onChange={handleChange}
						placeholder='Confirm Password'
						required
						className="w-full rounded-md px-6 py-3 border-1 border-[#D9D9D9]"
					/>
				</div>
				{message && <p className="text-sm text-red-500">{message}</p>}
				<div className='flex flex-col gap-2 w-full'>
					<button
						type="submit"
						className="flex justify-center items-center text-white py-2 px-2 rounded-md w-full bg-[#E84435] cursor-pointer"
						disabled={loading}
					>
						{loading ? (
							<svg
								className="animate-spin h-5 w-5 mr-2 text-white"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
							>
								<circle
									className="opacity-25"
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									strokeWidth="4"
								/>
								<path
									className="opacity-75"
									fill="currentColor"
									d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
								/>
							</svg>
						) : (
							'Sign Ups'
						)}
					</button>
					<div className='w-full flex justify-center items-center text-gray-400 text-[12px] gap-4'>
						<hr className='w-1/4'/>OR<hr className='w-1/4'/>
					</div>
					<button
						onClick={handleGoogleAuth}
						type="button"
						className="flex flex-row justify-center gap-2 text-white py-2 px-2 rounded-md w-full bg-secondary-900 cursor-pointer"
					>
						<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google logo" loading="lazy"/>
						Google
					</button>
				</div>
				<p className="w-full flex justify-center items-center gap-2 font-semibold">
					Already have an account?{' '}
					<span
						onClick={() => navigate('/auth/login', {state: {role: 'candidate'}})}
						className="text-[#E84435] cursor-pointer"
					>
						Sign in
					</span>
				</p>
			</form>
		</div>
	);
};

export default CandidateForm;