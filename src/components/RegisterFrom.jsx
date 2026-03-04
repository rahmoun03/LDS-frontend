import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Check, X, AlertCircle, Mail, CheckCircle, Clock, ArrowRight, Loader2, User, Building2 } from 'lucide-react';
import { registerUser, loginGoogle } from '@/api/auth';
import UserTypeSelection from './UserTypeSelection';
import Modal from './Modal';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { resendVerificationEmail } from '@/api/auth';

const RegisterForm = ({ open, setOpen }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        first_name: '',
        last_name: '',
        role: ''
    });

    // Registration states
    const [currentStep, setCurrentStep] = useState('register'); // 'register' | 'verify-email'
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [touched, setTouched] = useState({
        password: false,
        confirmPassword: false
    });
    const [showModal, setShowModal] = useState(false);

    // Email verification redirect countdown
    const [countdown, setCountdown] = useState(10);

    // Timer for redirect to login
    useEffect(() => {
        if (currentStep === 'verify-email' && countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else if (countdown === 0) {
            navigate('/login');
        }
    }, [countdown, currentStep, navigate]);

    const handleGoogleLogin = async (role) => {
        try {
            const res = await loginGoogle(role);
            console.log('google response : ', res);
        } catch (e) {
            console.log('error making request ==', e);
        }
    };

    const handleSelect = (type) => {
        console.log("Selected:", type);
        handleGoogleLogin(type);
        setShowModal(false);
    };

    // Validation logic
    const passwordsMatch = formData.password === formData.confirmPassword;
    const confirmPasswordEmpty = formData.confirmPassword === '';
    const showConfirmError = touched.confirmPassword && !confirmPasswordEmpty && !passwordsMatch;
    const showConfirmSuccess = touched.confirmPassword && !confirmPasswordEmpty && passwordsMatch;

    const validationState = showConfirmError ? 'error' : showConfirmSuccess ? 'success' : 'default';

    const getIconColor = () => {
        switch (validationState) {
            case 'error': return 'text-red-500';
            case 'success': return 'text-green-500';
            default: return 'text-gray-400';
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleBlur = (field) => {
        setTouched(prev => ({
            ...prev,
            [field]: true
        }));
    };

    // Registration submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);

        if (formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match.');
            setLoading(false);
            return;
        }

        if (!formData.role) {
            toast.error('Please select your role.');
            setLoading(false);
            return;
        }

        try {
            await registerUser(formData);
            await resendVerificationEmail(formData.email);
            toast.success('Registration successful! Check your email.');
            setCurrentStep('verify-email');
            setCountdown(10);
        } catch (error) {
            console.error('Registration error:', error);
            toast.error(error?.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoToLogin = () => {
        navigate('/login');
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
                staggerChildren: 0.05 // Faster stagger
            }
        },
        exit: { opacity: 0, x: 20 }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
    };

    // REGISTRATION FORM VIEW
    if (currentStep === 'register') {
        return (
            <motion.div
                className='w-full h-full flex flex-col justify-center items-start p-4 md:p-6 lg:p-8 gap-4 overflow-y-auto no-scrollbar max-w-2xl mx-auto'
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={containerVariants}
            >
                <Modal isOpen={showModal} onClose={() => setShowModal(false)} className='z-100'>
                    <UserTypeSelection
                        onSelect={handleSelect}
                        onClose={() => setShowModal(false)}
                    />
                </Modal>

                <div className="space-y-1 w-full">
                    <motion.h1
                        variants={itemVariants}
                        className="font-bold text-2xl md:text-3xl bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent"
                    >
                        Create Account
                    </motion.h1>
                    <motion.p variants={itemVariants} className="text-sm text-gray-500">
                        Join our community today.
                    </motion.p>
                </div>

                <form className='w-full flex flex-col gap-3' onSubmit={handleSubmit}>
                    {/* Name Fields */}
                    <motion.div variants={itemVariants} className='flex w-full gap-3 flex-col sm:flex-row'>
                        <div className="flex w-full flex-col gap-1">
                            <label className="text-xs font-medium text-gray-700">First Name</label>
                            <input
                                type="text"
                                name="first_name"
                                value={formData.first_name}
                                onChange={handleChange}
                                placeholder='John'
                                required
                                className="w-full rounded-md px-3 py-2 text-sm border border-gray-200 bg-gray-50/50 focus:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                            />
                        </div>
                        <div className="flex w-full flex-col gap-1">
                            <label className="text-xs font-medium text-gray-700">Last Name</label>
                            <input
                                type="text"
                                name="last_name"
                                value={formData.last_name}
                                onChange={handleChange}
                                placeholder='Doe'
                                required
                                className="w-full rounded-md px-3 py-2 text-sm border border-gray-200 bg-gray-50/50 focus:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                            />
                        </div>
                    </motion.div>

                    {/* Email */}
                    <motion.div variants={itemVariants} className="flex w-full flex-col gap-1">
                        <label className="text-xs font-medium text-gray-700">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder='john@example.com'
                            required
                            className="w-full rounded-md px-3 py-2 text-sm border border-gray-200 bg-gray-50/50 focus:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                        />
                    </motion.div>

                    {/* Password Fields */}
                    <motion.div variants={itemVariants} className="flex flex-col gap-3">
                        <div className="flex w-full flex-col gap-1">
                            <label className="text-xs font-medium text-gray-700">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    onBlur={() => handleBlur('password')}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full rounded-md px-3 py-2 text-sm border border-gray-200 bg-gray-50/50 focus:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex w-full flex-col gap-1">
                            <label className="text-xs font-medium text-gray-700">Confirm Password</label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    onBlur={() => handleBlur('confirmPassword')}
                                    placeholder="Confirm your password"
                                    required
                                    className={`w-full rounded-md px-3 py-2 text-sm border bg-gray-50/50 focus:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 pr-10 ${validationState === 'error' ? 'border-red-300 focus:border-red-500 focus:ring-red-200' :
                                        validationState === 'success' ? 'border-green-300 focus:border-green-500 focus:ring-green-200' :
                                            'border-gray-200'
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                                {!confirmPasswordEmpty && (
                                    <div className={`absolute right-2 top-1/2 transform -translate-y-1/2 ${getIconColor()}`}>
                                        {showConfirmError && <X size={16} />}
                                        {showConfirmSuccess && <Check size={16} />}
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Role Selection */}
                    <motion.div variants={itemVariants} className='w-full space-y-1'>
                        <label className="text-xs font-medium text-gray-700">I am a</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'candidate' })}
                                className={`relative flex flex-col items-center justify-center gap-1.5 p-3 rounded-lg border transition-all duration-200 ${formData.role === 'candidate'
                                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                                    }`}
                            >
                                <User className={`w-5 h-5 ${formData.role === 'candidate' ? 'fill-primary-50' : ''}`} />
                                <span className="font-medium text-xs">Candidate</span>
                                {formData.role === 'candidate' && (
                                    <div className="absolute top-1.5 right-1.5 text-primary-500">
                                        <CheckCircle size={14} className="fill-current" />
                                    </div>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'client' })}
                                className={`relative flex flex-col items-center justify-center gap-1.5 p-3 rounded-lg border transition-all duration-200 ${formData.role === 'client'
                                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                                    }`}
                            >
                                <Building2 className={`w-5 h-5 ${formData.role === 'client' ? 'fill-primary-50' : ''}`} />
                                <span className="font-medium text-xs">Client</span>
                                {formData.role === 'client' && (
                                    <div className="absolute top-1.5 right-1.5 text-primary-500">
                                        <CheckCircle size={14} className="fill-current" />
                                    </div>
                                )}
                            </button>
                        </div>
                    </motion.div>

                    {message && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 bg-red-50 p-2 rounded-md border border-red-100">{message}</motion.p>}

                    {/* Submit Section */}
                    <motion.div variants={itemVariants} className='flex flex-col gap-3 w-full pt-1'>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-2.5 rounded-lg bg-primary-500 text-white text-sm font-semibold shadow-md shadow-primary-500/20 hover:bg-primary-600 hover:shadow-primary-600/30 active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100 flex justify-center items-center"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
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

                    <motion.p variants={itemVariants} className="text-center text-xs text-gray-600 pb-2">
                        Already have an account?{' '}
                        <span
                            onClick={() => navigate('/login')}
                            className="text-primary-600 hover:text-primary-700 font-semibold cursor-pointer underline hover:no-underline transition-all"
                        >
                            Sign in
                        </span>
                    </motion.p>
                </form>
            </motion.div>
        );
    }

    // EMAIL VERIFICATION MESSAGE VIEW
    return (
        <div className='w-full h-full flex flex-col justify-center items-center p-4 md:p-6 overflow-y-auto'>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="w-full max-w-sm bg-white rounded-xl shadow-none md:shadow-lg md:border border-gray-100 p-6"
            >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="relative"
                    >
                        <div className="w-16 h-16 rounded-full bg-primary-500/10 flex items-center justify-center">
                            <Mail className="w-8 h-8 text-primary-500" />
                        </div>
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white"
                        >
                            <CheckCircle className="w-3 h-3 text-white" />
                        </motion.div>
                    </motion.div>
                </div>

                {/* Title */}
                <h1 className="text-xl font-bold text-center text-gray-900 mb-1">
                    Check Your Email
                </h1>

                {/* Description */}
                <p className="text-center text-sm text-gray-500 mb-4">
                    We've sent a verification link to
                </p>

                {/* Email Badge */}
                <div className="rounded-md bg-gray-50 border border-gray-200 p-2 mb-4 text-center">
                    <p className="font-semibold text-sm text-gray-900">
                        {formData.email}
                    </p>
                </div>

                {/* Instructions */}
                <div className="rounded-md bg-primary-50 border-l-4 border-primary-500 p-3 mb-4">
                    <p className="text-xs text-primary-700">
                        Click the link in the email to verify your account. If you don't see it, check your spam folder.
                    </p>
                </div>

                {/* Countdown */}
                <div className="flex items-center justify-center gap-2 mb-4 text-xs text-gray-500 bg-gray-50 py-1.5 px-3 rounded-full w-fit mx-auto">
                    <Clock className="w-3 h-3" />
                    <p>
                        Redirecting to login in{' '}
                        <span className="font-bold text-primary-600 tabular-nums">
                            {countdown}s
                        </span>
                    </p>
                </div>

                {/* Go to Login Button */}
                <button
                    onClick={handleGoToLogin}
                    className="w-full py-2.5 rounded-lg font-semibold text-sm text-white bg-primary-500 hover:bg-primary-600 transition-all duration-200 flex items-center justify-center gap-2 group shadow-md shadow-primary-500/20"
                >
                    Go to Login Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Resend Email */}
                <div className="mt-4 text-center">
                    <p className="text-xs text-gray-500">
                        Didn't receive the email?{' '}
                        <button
                            onClick={() => {
                                // Add resend email logic here
                                toast.success('Verification email resent!');
                            }}
                            className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                        >
                            Resend
                        </button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default RegisterForm;
