import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Mail, CheckCircle, Clock, ArrowRight, XCircle, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { verifyEmail, resendVerificationEmail, getEmailFromToken } from '@/api/auth';
import toast from 'react-hot-toast';

import { brand } from "@/constants/brand";

const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const { token } = useParams(); // Get token from URL params
  console.log('Token from URL:', token);
  const [verificationState, setVerificationState] = useState('verifying'); // 'verifying' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [countdown, setCountdown] = useState(5);

  // Verify email on component mount
  useEffect(() => {
    const performVerification = async () => {
      if (!token) {
        setVerificationState('error');
        setErrorMessage('Invalid verification link. Token is missing.');
        return;
      }

      try {
        setVerificationState('verifying');
        console.log('Verifying token:', token);
        const response = await verifyEmail(token);
        
        console.log('Verification response:', response);
        toast.success('Email verified successfully! 🎉');
        setVerificationState('success');
        
      } catch (error) {
        console.error('Verification error:', error);
        setVerificationState('error');
        setErrorMessage(error.message || 'Verification failed. The link may be expired or invalid.');
        toast.error(error.message || 'Email verification failed');
      }
    };

    performVerification();
  }, [token]);

  // Countdown timer (only for success state)
  useEffect(() => {
    if (verificationState === 'success' && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            navigate('/login');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [countdown, verificationState, navigate]);

  const handleGoToLogin = () => {
    navigate('/login');
  };

  const handleGoToRegister = async () => {
	const email = await getEmailFromToken(token);
	await resendVerificationEmail(email);
    navigate('/login');
  };

  // VERIFYING STATE
  if (verificationState === 'verifying') {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4"
        style={{ backgroundColor: brand.gray[50] }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div
            className="bg-white rounded-2xl shadow-xl p-8 border"
            style={{ borderColor: brand.gray[200] }}
          >
            {/* Loading Icon */}
            <div className="flex justify-center mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ backgroundColor: brand.primary.light }}
              >
                <Loader2 className="w-10 h-10" style={{ color: brand.primary.base }} />
              </motion.div>
            </div>

            {/* Title */}
            <h1
              className="text-2xl font-bold text-center mb-3"
              style={{ color: brand.gray[700] }}
            >
              Verifying Your Email
            </h1>

            {/* Description */}
            <p className="text-center mb-6" style={{ color: brand.gray[500] }}>
              Please wait while we verify your email address...
            </p>

            {/* Progress Steps */}
            <div className="space-y-3 mb-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-700">Reading verification token...</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
                  <Loader2 className="w-5 h-5 text-white animate-spin" />
                </div>
                <p className="text-sm font-medium text-gray-700">Validating your account...</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 0.5, x: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-400">Activating your account...</p>
              </motion.div>
            </div>

            {/* Animated Progress Bar */}
            <div
              className="w-full h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: brand.gray[200] }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: brand.primary.base }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // SUCCESS STATE
  if (verificationState === 'success') {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4"
        style={{ backgroundColor: brand.gray[50] }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div
            className="bg-white rounded-2xl shadow-xl p-8 border"
            style={{ borderColor: brand.gray[200] }}
          >
            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="relative"
              >
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute inset-0 rounded-full bg-green-500 opacity-20"
                />
              </motion.div>
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-center mb-3 text-green-600">
              Email Verified Successfully!
            </h1>

            {/* Description */}
            <p className="text-center mb-6" style={{ color: brand.gray[500] }}>
              Your email has been verified. You can now log in to your account.
            </p>

            {/* Success Message Box */}
            <div
              className="rounded-lg p-4 mb-6"
              style={{ backgroundColor: '#F0FDF4', borderLeft: '4px solid #22C55E' }}
            >
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-green-800 mb-1">Account Activated</p>
                  <p className="text-sm text-green-700">
                    Welcome aboard! Your account is now active and ready to use.
                  </p>
                </div>
              </div>
            </div>

            {/* Countdown */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <Clock className="w-5 h-5" style={{ color: brand.gray[500] }} />
              <p className="text-sm" style={{ color: brand.gray[500] }}>
                Redirecting to login in{' '}
                <span className="font-bold" style={{ color: brand.primary.base }}>
                  {countdown}
                </span>{' '}
                seconds
              </p>
            </div>

            {/* Progress Bar */}
            <div
              className="w-full h-2 rounded-full mb-6 overflow-hidden"
              style={{ backgroundColor: brand.gray[200] }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: brand.primary.base }}
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 5, ease: 'linear' }}
              />
            </div>

            {/* Go to Login Button */}
            <button
              onClick={handleGoToLogin}
              className="w-full py-3 rounded-lg font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 group"
              style={{ backgroundColor: brand.primary.base }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.primary.hover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.primary.base)}
            >
              Go to Login Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ERROR STATE
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: brand.gray[50] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div
          className="bg-white rounded-2xl shadow-xl p-8 border"
          style={{ borderColor: brand.gray[200] }}
        >
          {/* Error Icon */}
          <div className="flex justify-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="relative"
            >
              <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="w-12 h-12 text-red-500" />
              </div>
            </motion.div>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-center mb-3 text-red-600">
            Verification Failed
          </h1>

          {/* Description */}
          <p className="text-center mb-6" style={{ color: brand.gray[500] }}>
            We couldn't verify your email address.
          </p>

          {/* Error Message Box */}
          <div
            className="rounded-lg p-4 mb-6"
            style={{ backgroundColor: '#FEF2F2', borderLeft: '4px solid #EF4444' }}
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-800 mb-1">Error Details</p>
                <p className="text-sm text-red-700">
                  {errorMessage || 'The verification link is invalid or has expired.'}
                </p>
              </div>
            </div>
          </div>

          {/* Possible Solutions */}
          <div
            className="rounded-lg p-4 mb-6"
            style={{ backgroundColor: brand.gray[50] }}
          >
            <p className="text-sm font-semibold text-gray-700 mb-2">What you can do:</p>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>Request a new verification email</li>
              <li>Check if you already verified your account</li>
              <li>Contact support if the problem persists</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleGoToRegister}
              className="w-full py-3 rounded-lg font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2"
              style={{ backgroundColor: brand.primary.base }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.primary.hover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.primary.base)}
            >
              Request New Verification
            </button>

            <button
              onClick={handleGoToLogin}
              className="w-full py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
              style={{ 
                backgroundColor: 'transparent', 
                border: `2px solid ${brand.primary.base}`,
                color: brand.primary.base 
              }}
            >
              Try Login Instead
            </button>
          </div>

          {/* Help Text */}
          <p className="text-center mt-6 text-sm" style={{ color: brand.gray[500] }}>
            Need help? Contact{' '}
            <a
              href="mailto:support@example.com"
              className="font-semibold underline"
              style={{ color: brand.primary.base }}
            >
              support@example.com
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default VerifyEmailPage;
