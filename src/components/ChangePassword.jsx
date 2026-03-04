import { X, Eye, EyeOff, Lock, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { changePassword } from '@/api/auth';
import { motion, AnimatePresence } from "framer-motion";

export const ChangePasswordPopUp = ({ setShowPasswordModal }) => {

	const [currentPassword, setCurrentPassword] = useState("");
	const [newPassword, setNewPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [showCurrentPassword, setShowCurrentPassword] = useState(false);
	const [showNewPassword, setShowNewPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [loading, setLoading] = useState(false);

	// NEW: for storing incoming backend errors
	const [errors, setErrors] = useState([]);

	const handlePasswordChange = async (e) => {
		e.preventDefault();
		setLoading(true);

		// simple client-side checks
		if (newPassword !== confirmPassword) {
			setErrors(["New passwords do not match"]);
			setLoading(false);
			return;
		}
		if (newPassword.length < 8) {
			setErrors(["Password must be at least 8 characters long"]);
			setLoading(false);
			return;
		}

		// clear old errors before new request
		setErrors([]);

		try {
			await changePassword(currentPassword, newPassword);
			// Success
			setConfirmPassword("");
			setNewPassword("");
			setCurrentPassword("");
			setShowPasswordModal(false);
		} catch (error) {
			// Handle both array of Error and single Error
			if (Array.isArray(error)) {
				setErrors(error.map(e => e.message));
			} else {
				setErrors([error.message || "Failed to change password"]);
			}
		} finally {
			setLoading(false);
		}
	};

	const closeModal = () => {
		setShowPasswordModal(false);
		setCurrentPassword("");
		setNewPassword("");
		setConfirmPassword("");
		setErrors([]);
	};

	return (
		<AnimatePresence>
			<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
				{/* Backdrop */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					className="absolute inset-0 bg-black/60 backdrop-blur-sm"
					onClick={closeModal}
				></motion.div>

				{/* Modal */}
				<motion.div
					initial={{ scale: 0.95, opacity: 0, y: 20 }}
					animate={{ scale: 1, opacity: 1, y: 0 }}
					exit={{ scale: 0.95, opacity: 0, y: 20 }}
					className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 overflow-hidden"
				>
					{/* Header */}
					<div className="flex items-center justify-between mb-6">
						<div className="flex items-center gap-3">
							<div className="p-2 bg-primary-50 rounded-lg">
								<Lock className="w-5 h-5 text-primary-500" />
							</div>
							<div>
								<h3 className="text-lg font-bold text-gray-900">
									Change Password
								</h3>
								<p className="text-xs text-gray-500">Update your account security</p>
							</div>
						</div>
						<button
							onClick={closeModal}
							className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded-full transition-all"
						>
							<X className="w-5 h-5" />
						</button>
					</div>

					{/* Display backend errors */}
					{errors.length > 0 && (
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: 'auto' }}
							className="mb-4 bg-red-50 border border-red-100 rounded-lg p-3"
						>
							{errors.map((err, idx) => (
								<div key={idx} className="flex items-center gap-2 text-xs text-red-600 font-medium">
									<AlertCircle className="w-3 h-3" />
									<span>{err}</span>
								</div>
							))}
						</motion.div>
					)}

					{/* Form */}
					<form onSubmit={handlePasswordChange}>
						<div className="space-y-4">
							{/* Current Password */}
							<div className="space-y-1.5">
								<label className="text-xs font-semibold text-gray-700">
									Current Password
								</label>
								<div className="relative">
									<input
										type={showCurrentPassword ? "text" : "password"}
										value={currentPassword}
										onChange={(e) => setCurrentPassword(e.target.value)}
										className="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm"
										placeholder="Enter current password"
									/>
									<button
										type="button"
										onClick={() => setShowCurrentPassword(!showCurrentPassword)}
										className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
									>
										{showCurrentPassword ? (
											<EyeOff className="w-4 h-4" />
										) : (
											<Eye className="w-4 h-4" />
										)}
									</button>
								</div>
							</div>

							{/* New Password */}
							<div className="space-y-1.5">
								<label className="text-xs font-semibold text-gray-700">
									New Password
								</label>
								<div className="relative">
									<input
										type={showNewPassword ? "text" : "password"}
										value={newPassword}
										onChange={(e) => setNewPassword(e.target.value)}
										className="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm"
										placeholder="Enter new password"
									/>
									<button
										type="button"
										onClick={() => setShowNewPassword(!showNewPassword)}
										className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
									>
										{showNewPassword ? (
											<EyeOff className="w-4 h-4" />
										) : (
											<Eye className="w-4 h-4" />
										)}
									</button>
								</div>
							</div>

							{/* Confirm Password */}
							<div className="space-y-1.5">
								<label className="text-xs font-semibold text-gray-700">
									Confirm New Password
								</label>
								<div className="relative">
									<input
										type={showConfirmPassword ? "text" : "password"}
										value={confirmPassword}
										onChange={(e) => setConfirmPassword(e.target.value)}
										className="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm"
										placeholder="Confirm new password"
									/>
									<button
										type="button"
										onClick={() => setShowConfirmPassword(!showConfirmPassword)}
										className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
									>
										{showConfirmPassword ? (
											<EyeOff className="w-4 h-4" />
										) : (
											<Eye className="w-4 h-4" />
										)}
									</button>
								</div>
							</div>

							{/* Password strength indicator */}
							{newPassword && (
								<div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
									<div className={`w-2 h-2 rounded-full ${newPassword.length < 8 ? "bg-red-500" :
											newPassword.length < 12 ? "bg-yellow-500" : "bg-green-500"
										}`} />
									<span className="text-xs text-gray-600">
										Password strength: {' '}
										<span className="font-medium">
											{newPassword.length < 8 ? "Weak" :
												newPassword.length < 12 ? "Good" : "Strong"}
										</span>
									</span>
								</div>
							)}
						</div>

						{/* Actions */}
						<div className="flex gap-3 mt-8">
							<button
								onClick={closeModal}
								type="button"
								className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors"
							>
								Cancel
							</button>
							<button
								type="submit"
								disabled={
									loading ||
									!currentPassword ||
									!newPassword ||
									!confirmPassword
								}
								className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-primary-500 hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary-500/20"
							>
								{loading && <Loader2 className="w-4 h-4 animate-spin" />}
								Update Password
							</button>
						</div>
					</form>
				</motion.div>
			</div>
		</AnimatePresence>
	);
};
