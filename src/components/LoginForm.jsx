import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { loginUser, loginGoogle } from '@/api/auth';
import { useCandidateUserStore } from '../store/UserStore';
import { useGetAccessToken } from '../store/useAccessToken';
import UserTypeSelection from './UserTypeSelection';
import Modal from './Modal';
import { useGetProfileData } from '../hook/useProfile';
import toast from 'react-hot-toast';
import { resetPassword } from '../api/auth';
import { motion } from 'framer-motion';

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
			console.log('Reset Email : ', resetEmail);
			await resetPassword(resetEmail);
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
			else if (data.user['role'] === 'client') {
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
			let errorMsg = error.message;
			if (errorMsg === 'Unexpected error') {
				errorMsg = 'Login Failed, please check your credentials';
			}
			toast.error(errorMsg);
			setMessage(errorMsg);
		} finally {
			setLoading(false);
		}
	};

	// Animation variants
	const containerVariants = {
		hidden: { opacity: 0, x: -20 },
		visible: {
			opacity: 1,
			x: 0,
			transition: {
				duration: 0.5,
				staggerChildren: 0.05
			}
		},
		exit: { opacity: 0, x: 20 }
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 10 },
		visible: { opacity: 1, y: 0 }
	};

	return (
		<motion.div
			className='w-full h-full flex flex-col justify-center items-start p-4 md:p-6 lg:p-8 gap-4 overflow-y-auto no-scrollbar max-w-2xl mx-auto'
			initial="hidden"
			animate="visible"
			exit="exit"
			variants={containerVariants}
		>
			{/* User Type Selection Modal */}
			<Modal isOpen={showModal} onClose={() => setShowModal(false)} className='z-100'>
				<UserTypeSelection
					onSelect={handleSelect}
					onClose={() => setShowModal(false)}
				/>
			</Modal>

			{/* Forgot Password Modal */}
			<Modal isOpen={showForgotPassword} onClose={() => setShowForgotPassword(false)}>
				<div className="bg-white rounded-xl p-6 w-full flex flex-col items-center justify-center">
					<div className='w-full'>

						<button
							onClick={() => setShowForgotPassword(false)}
							className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 text-sm font-medium transition-colors"
						>
							<ArrowLeft size={16} />
							Back to Login
						</button>

						<h2 className="text-xl font-bold text-gray-900 mb-1">Forgot Password?</h2>
						<p className="text-gray-500 mb-6 text-sm">
							Enter your email address and we'll send you a link to reset your password.
						</p>

						<form onSubmit={handleForgotPassword}>
							<div className="mb-4">
								<label className="text-gray-700 font-medium mb-1.5 block text-xs">Email Address</label>
								<div className="relative">
									<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
									<input
										type="email"
										value={resetEmail}
										onChange={(e) => setResetEmail(e.target.value)}
										placeholder="Enter your email"
										required
										className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
									/>
								</div>
							</div>

							<button
								type="submit"
								disabled={resetLoading}
								className="w-full bg-primary-500 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm"
							>
								{resetLoading ? (
									<Loader2 className="w-4 h-4 animate-spin" />
								) : (
									'Send Reset Link'
								)}
							</button>
						</form>
					</div>
				</div>
			</Modal>

			<div className="space-y-1 w-full">
				<motion.h1
					variants={itemVariants}
					className="font-bold text-2xl md:text-3xl bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent"
				>
					Welcome back!
				</motion.h1>
				<motion.p variants={itemVariants} className="text-sm text-gray-500">
					Welcome back, please enter your details
				</motion.p>
			</div>

			<form className='w-full flex flex-col gap-4' onSubmit={handleSubmit}>
				<motion.div variants={itemVariants} className="flex w-full flex-col gap-1">
					<label className="text-xs font-medium text-gray-700">Email Address</label>
					<input
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						placeholder='Enter Email'
						required
						className="w-full rounded-md px-3 py-2.5 text-sm border border-gray-200 bg-gray-50/50 focus:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
					/>
				</motion.div>

				<motion.div variants={itemVariants} className="flex w-full flex-col gap-1">
					<label className="text-xs font-medium text-gray-700">Password</label>
					<div className="relative">
						<input
							type={showPassword ? "text" : "password"}
							name="password"
							value={formData.password}
							onChange={handleChange}
							placeholder="Enter your password"
							className="w-full rounded-md px-3 py-2.5 pr-10 text-sm border border-gray-200 bg-gray-50/50 focus:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
						/>
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
							aria-label={showPassword ? "Hide password" : "Show password"}
						>
							{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
						</button>
					</div>
				</motion.div>

				<motion.div variants={itemVariants} className="flex w-full justify-end items-center">
					<button
						type="button"
						onClick={() => setShowForgotPassword(true)}
						className="text-xs font-semibold text-primary-500 cursor-pointer hover:text-primary-600 transition-colors"
					>
						Forgot Password?
					</button>
				</motion.div>

				{message && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 bg-red-50 p-2 rounded-md border border-red-100">{message}</motion.p>}

				<motion.div variants={itemVariants} className='flex flex-col gap-3 w-full pt-1'>
					<button
						type="submit"
						disabled={loading}
						className="w-full py-2.5 rounded-lg bg-primary-500 text-white text-sm font-semibold shadow-md shadow-primary-500/20 hover:bg-primary-600 hover:shadow-primary-600/30 active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100 flex justify-center items-center"
					>
						{loading ? (
							<Loader2 className="w-4 h-4 animate-spin" />
						) : (
							'Login'
						)}
					</button>

					<div className="relative flex items-center justify-center w-full">
						<div className="absolute w-full border-t border-gray-200"></div>
						<span className="relative px-2 bg-white text-[10px] text-gray-400 uppercase tracking-wider">Or continue with</span>
					</div>

					<button
						onClick={() => setShowModal(!showModal)}
						type="button"
						className="w-full flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
					>
						<img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-4 h-4" loading="lazy" />
						<span>Google</span>
					</button>
				</motion.div>

				<motion.p variants={itemVariants} className="w-full flex justify-center items-center gap-1.5 text-xs font-medium text-gray-600 pb-2">
					Don't have an account?{' '}
					<span
						onClick={() => navigate('/Register')}
						className="text-primary-600 font-semibold cursor-pointer underline hover:no-underline transition-all"
					>
						Sign up
					</span>
				</motion.p>
			</form>
		</motion.div>
	);
};

export default LoginForm;
