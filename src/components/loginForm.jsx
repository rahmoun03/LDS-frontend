import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, ArrowLeft } from 'lucide-react';
import { loginUser, loginGoogle } from '@/api/auth';
import { useCandidateUserStore } from '../../store/UserStore';
import { useGetAccessToken } from '../../store/useAccessToken';
import UserTypeSelection from './UserTypeSelection';
import Modal from './Modal';
import { useGetProfileData } from '../../hook/useProfile';
import toast from 'react-hot-toast';

const LoginForm = ({ setOpen }) => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ email: '', password: '' });
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState('');
	const { setUser } = useCandidateUserStore();
	const { getAccess } = useGetAccessToken();
	const [showPassword, setShowPassword] = useState(false);
	const [showModal, setShowModal] = useState(false);
	const [showForgotPassword, setShowForgotPassword] = useState(false);
	const [resetEmail, setResetEmail] = useState('');
	const [resetLoading, setResetLoading] = useState(false);
	const { getProfileData } = useGetProfileData();
	
	const handleSelect = (type) => {
		console.log("Selected:", type);
		handleGoogleLogin(type);
		setShowModal(false);
	};

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleGoogleLogin = async (role) => {
		try {
			console.log('role=========>', role);
			
			const res = await loginGoogle(role);
			console.log('google response : ', res);
		} catch (e) {
			console.log('error making request ==', e);
		}
	};

	const handleForgotPassword = async (e) => {
		e.preventDefault();
		setResetLoading(true);

		try {
			// Replace with your actual forgot password API
			// await forgotPasswordAPI(resetEmail);
			console.log('Reset Email : ', resetEmail);
			await resetPassword(resetEmail);
			// Simulate API call
			await new Promise(resolve => setTimeout(resolve, 1500));

			toast.success('Password reset link sent to your email!');
			setShowForgotPassword(false);
			setResetEmail('');
		} catch (error) {
			toast.error('Failed to send reset link. Please try again.');
		} finally {
			setResetLoading(false);
		}
	};

	
	// console.log('Handling /auth/success in LoginForm' , window.location.pathname);
	// 	if (window.location.pathname === '/auth/success') {
	// 		const data =  getProfileData();
	// 		getAccess(data.user.access);
	// 		setUser(data.user);
	// 			if (data.user.profile_completed) {
	// 				if (data.user.verification_status === 'verified') {
	// 					navigate('/candidate/dashboard');
	// 				} else {
	// 					navigate('/candidate/profile');
	// 				}
	// 			} else {
	// 				navigate('/candidate/upload-resume/preview-info');
	// 			}
	// 	}
	const handleSubmit = async (e) => {
		e.preventDefault();
		setMessage('');
		setLoading(true);

		try {
			const data = await loginUser(formData);
			getAccess(data.user['access']);
			setUser(data.user);

			if (data.user['role'] === 'candidate' && data.user['is_staff'] === false) {

				if (data.user['profile_completed']) {
					if (data.user['verification_status'] === 'verified') {
						navigate('/candidate/dashboard');
					} else {
						navigate('/candidate/profile');
					}
				} else {
					navigate('/candidate/upload-resume/preview-info');
				}
			} else if (data.user['role'] === 'client') {
				if (data.user['profile_completed']) {
					navigate('/client/explore');
				} else {
					navigate('/client/complete_informations');
				}
			} else if (data.user['is_staff'] === true) {
				navigate('/admin/pages/client');
			}
			//FIXI L9ALWA @achebchob
			// } else {
			// 	setMessage('Login Failed, there is a problem in your informations');
			// }
			else if (data.user['role'] === 'client') {
				// navigate('/client/explore')
				
				if (data.user['profile_completed']) {
					navigate('/client/explore');
				} else {
					navigate('/client/complete_informations');
				}
			} else if (data.user['is_staff'] === true) {
				navigate('/admin/pages/client');
			} else {
				setMessage('Login Failed, there is a problem in your informations');
			}
		} catch (error) {
			console.log('Login error:', error);
			if (error.message == 'Unexpected error'){
				error.message = 'Login Failed, please check your credentials';
			}
			toast.error(error.message);
			setMessage(error.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className='w-full text-[14px] flex flex-col justify-start items-start p-4 md:p-10 lg:p-14 xl:28 gap-8 overflow-y-scroll no-scrollbar'>
			{/* User Type Selection Modal */}
			<Modal isOpen={showModal} onClose={() => setShowModal(false)} className='z-100'>
				<UserTypeSelection
					onSelect={handleSelect}
					onClose={() => setShowModal(false)}
				/>
			</Modal>

			{/* Forgot Password Modal */}
			<Modal isOpen={showForgotPassword} onClose={() => setShowForgotPassword(false)}>
				<div className="bg-white rounded-xl p-6 w-full  flex flex-col items-center justify-center">
					<div className=''>

						<button
							onClick={() => setShowForgotPassword(false)}
							className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
						>
							<ArrowLeft size={20} />
							Back to Login
						</button>

						<h2 className="text-2xl font-bold text-gray-900 mb-2">Forgot Password?</h2>
						<p className="text-gray-600 mb-6">
							Enter your email address and we'll send you a link to reset your password.
						</p>

						<form onSubmit={handleForgotPassword}>
							<div className="mb-4">
								<label className="text-gray-900 font-semibold mb-2 block">Email Address</label>
								<div className="relative">
									<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
									<input
										type="email"
										value={resetEmail}
										onChange={(e) => setResetEmail(e.target.value)}
										placeholder="Enter your email"
										required
										className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-500"
									/>
								</div>
							</div>

							<button
								type="submit"
								disabled={resetLoading}
								className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
							>
								{resetLoading ? (
									<svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
										<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
										<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
									</svg>
								) : (
									'Send Reset Link'
								)}
							</button>
						</form>
					</div>
				</div>
			</Modal>

			<h1 className="font-bold text-2xl md:text-4xl">Welcome back!</h1>
			<p className="text-gray-500 font-semibold">Welcome back, please enter your details</p>

			<form className='w-full flex flex-col items-start gap-3' onSubmit={handleSubmit}>
				<div className="flex w-full flex-col gap-2">
					<label className="text-gray-900 font-semibold">Email :</label>
					<input
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						placeholder='Enter Email'
						required
						className="w-full rounded-[4px] px-6 py-3 border-1 border-[#D5D7DA] bg-primary-500/4"
					/>
				</div>

				<div className="flex w-full flex-col gap-2">
					<label className="text-gray-900 font-semibold">Password:</label>
					<div className="relative">
						<input
							type={showPassword ? "text" : "password"}
							name="password"
							value={formData.password}
							onChange={handleChange}
							placeholder="Enter your password"
							className="w-full rounded-[4px] px-6 py-3 pr-12 bg-primary-500/4 border border-[#D5D7DA] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
						/>
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
							aria-label={showPassword ? "Hide password" : "Show password"}
						>
							{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
						</button>
					</div>
				</div>

				<div className="flex w-full justify-end items-center">
					<button
						type="button"
						onClick={() => setShowForgotPassword(true)}
						className="font-semibold text-primary-500 cursor-pointer underline hover:text-primary-600 transition-colors"
					>
						Forgot Password?
					</button>
				</div>

				{message && <p className="text-sm text-red-500">{message}</p>}

				<div className='flex flex-col gap-2 w-full'>
					<button
						type="submit"
						className={`flex justify-center items-center text-white py-2 px-2 rounded-[4px] w-full bg-primary-500 cursor-pointer hover:bg-primary-600 transition-colors`}
					>
						{loading ? (
							<svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
								<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
								<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
							</svg>
						) : (
							'Login'
						)}
					</button>

					<div className='w-full flex justify-center items-center text-gray-400 text-[12px] gap-4'>
						<hr className='w-1/4' />
						OR
						<hr className='w-1/4' />
					</div>

					<button
						onClick={() => setShowModal(!showModal)}
						type="button"
						className="flex flex-row justify-center gap-2 text-black py-2 px-2 rounded-[4px] w-full bg-[#F8F8F8] border-1 border-[#D5D7DA] drop-shadow-[0_3px_3px_rgba(0,0,0,0.12)] cursor-pointer hover:bg-gray-100 transition-colors"
					>
						<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="" />
						Continue With Google
					</button>
				</div>

				<p className="w-full flex justify-center items-center gap-2 font-semibold">
					Don't have an account?{' '}
					<span
						onClick={() => navigate('/auth/register')}
						className="text-primary-500 font-semibold cursor-pointer underline hover:text-primary-600"
					>
						sign up
					</span>
				</p>
			</form>
		</div>
	);
};

export default LoginForm;
