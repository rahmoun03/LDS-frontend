import { useState, useEffect } from "react";
import { userProfileData } from "@/api/auth";
import { ChangePasswordPopUp } from "@/components/ChangePassword";
import { ArrowRight, User, Mail, Phone, Lock, Bell, Trash2, AlertTriangle, Save, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useGetProfileData, useDeleteProfile } from "../../hook/useProfile";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Settings = () => {
	const [formData, setFormData] = useState({
		email: "",
		phone: "",
		first_name: "",
		last_name: "",
		emailNotifications: false,
		jobRecommendations: true,
		password: "",
	});
	const [showPasswordModal, setShowPasswordModal] = useState(false);
	const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const { profile } = useGetProfileData();
	const { deleteProfile } = useDeleteProfile();
	const navigate = useNavigate();

	useEffect(() => {
		const fetchProfile = async () => {
			try {
				const data = await userProfileData();
				if (data) {
					setFormData((prev) => ({
						...prev,
						email: data.email || prev.email,
						phone: data.phone_number || prev.phone,
						first_name: data.first_name || "",
						last_name: data.last_name || "",
					}));
					localStorage.setItem("me", JSON.stringify(data));
				}
			} catch (error) {
				console.error("Error fetching profile:", error.message);
			}
		};
		fetchProfile();
	}, []);

	const handleInputChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		const userData = JSON.parse(localStorage.getItem("me")) || {};
		if (
			userData.email === formData.email &&
			(userData.phone_number === formData.phone) &&
			userData.first_name === formData.first_name &&
			userData.last_name === formData.last_name
		)
			return;

		userData.email = formData.email;
		userData.phone_number = formData.phone;
		userData.first_name = formData.first_name;
		userData.last_name = formData.last_name;
		delete userData.avatar;

		const updateUserData = async () => {
			try {
				await userProfileData("PUT", userData);
				toast.success("Profile updated successfully");
				localStorage.removeItem("me");
			} catch (error) {
				console.log("Error updating profile:", error);
				toast.error("Failed to update profile");
			}
		};

		updateUserData();
	};

	const deleteAccount = async () => {
		setIsDeleting(true);
		try {
			await deleteProfile(profile.id);
			// Assuming deleteProfile handles the API call. 
			// If successful, navigate to login.
			toast.success("Account deleted successfully");
			navigate('/login');
		} catch (error) {
			toast.error("Failed to delete account");
			setIsDeleting(false);
		}
	};

	const containerVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.5,
				staggerChildren: 0.1
			}
		}
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 10 },
		visible: { opacity: 1, y: 0 }
	};

	return (
		<motion.div
			className="w-full h-full max-w-7xl mx-auto px-4 py-8 font-[Montserrat] pb-40 overflow-y-auto no-scrollbar"
			initial="hidden"
			animate="visible"
			variants={containerVariants}
		>
			<div className="space-y-6">
				{/* Header */}
				<motion.div variants={itemVariants} className="mb-8">
					<h1 className="text-2xl font-bold text-gray-900">Settings</h1>
					<p className="text-gray-500 text-sm">Manage your account preferences and personal details.</p>
				</motion.div>

				{/* Account Settings */}
				<motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
					<div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
						<User className="w-5 h-5 text-primary-500" />
						<h2 className="text-lg font-semibold text-gray-900">
							Personal Information
						</h2>
					</div>

					<form onSubmit={handleSubmit} className="space-y-5">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
							<div className="space-y-1.5">
								<label className="text-xs font-semibold text-gray-700">First Name</label>
								<div className="relative">
									<input
										type="text"
										name="first_name"
										value={formData.first_name}
										onChange={handleInputChange}
										className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none text-sm"
										placeholder="Enter first name"
									/>
									<User className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
								</div>
							</div>
							<div className="space-y-1.5">
								<label className="text-xs font-semibold text-gray-700">Last Name</label>
								<div className="relative">
									<input
										type="text"
										name="last_name"
										value={formData.last_name}
										onChange={handleInputChange}
										className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none text-sm"
										placeholder="Enter last name"
									/>
									<User className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
								</div>
							</div>
						</div>

						<div className="space-y-1.5">
							<label className="text-xs font-semibold text-gray-700">Email Address</label>
							<div className="relative">
								<input
									type="email"
									name="email"
									value={formData.email}
									onChange={handleInputChange}
									className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none text-sm"
								/>
								<Mail className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
							</div>
						</div>

						<div className="space-y-1.5">
							<label className="text-xs font-semibold text-gray-700">Phone Number</label>
							<div className="relative">
								<input
									type="tel"
									name="phone"
									value={formData.phone}
									onChange={handleInputChange}
									className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none text-sm"
								/>
								<Phone className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
							</div>
						</div>

						<div className="pt-4 flex items-center justify-between border-t border-gray-100 mt-6">
							<div className="flex items-center gap-4">
								<div className="bg-gray-100 p-2 rounded-lg">
									<Lock className="w-5 h-5 text-gray-600" />
								</div>
								<div>
									<p className="text-sm font-semibold text-gray-900">Password</p>
									<p className="text-xs text-gray-500">Last changed recently</p>
								</div>
							</div>
							<button
								type="button"
								onClick={() => setShowPasswordModal(true)}
								className="text-sm font-medium text-primary-600 hover:text-primary-700 px-4 py-2 rounded-lg hover:bg-primary-50 transition-colors"
							>
								Change Password
							</button>
						</div>

						<div className="pt-6">
							<button
								type="submit"
								className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-primary-500/20 transition-all active:scale-[0.98]"
							>
								<Save className="w-4 h-4" />
								Save Changes
							</button>
						</div>
					</form>
				</motion.div>

				{/* Notifications Settings */}
				<motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
					<div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
						<Bell className="w-5 h-5 text-primary-500" />
						<h2 className="text-lg font-semibold text-gray-900">
							Notifications
						</h2>
					</div>

					<div className="flex items-center justify-between py-2">
						<div>
							<p className="font-semibold text-sm text-gray-900">Email Notifications</p>
							<p className="text-xs text-gray-500">
								Receive email updates about your applications
							</p>
						</div>
						<label className="relative inline-flex items-center cursor-pointer">
							<input
								type="checkbox"
								name="emailNotifications"
								checked={formData.emailNotifications}
								onChange={handleInputChange}
								className="sr-only peer"
							/>
							<div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-500"></div>
						</label>
					</div>
				</motion.div>

				{/* Delete Account */}
				<motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-red-100 p-6 overflow-hidden relative">
					<div className="flex items-start justify-between relative z-10">
						<div className="flex items-start gap-4">
							<div className="bg-red-50 p-3 rounded-xl">
								<AlertTriangle className="w-6 h-6 text-red-500" />
							</div>
							<div>
								<h3 className="text-base font-bold text-gray-900 mb-1">Delete Account</h3>
								<p className="text-sm text-gray-500 max-w-md">
									Permanently delete your account and all associated data. This action cannot be undone.
								</p>
							</div>
						</div>
						<button
							onClick={() => setShowDeleteConfirm(true)}
							className="bg-white border border-red-200 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
						>
							Delete Account
						</button>
					</div>
					{/* Background decoration */}
					<div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full opacity-50 -z-0 translate-x-12 -translate-y-12" />
				</motion.div>
			</div>

			{/* DELETE ACCOUNT CONFIRM MODAL */}
			<AnimatePresence>
				{showDeleteConfirm && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
					>
						<motion.div
							initial={{ scale: 0.9, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							exit={{ scale: 0.9, opacity: 0 }}
							className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full text-center relative overflow-hidden"
						>
							<div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
								<Trash2 className="w-6 h-6 text-red-600" />
							</div>

							<h3 className="text-lg font-bold text-gray-900 mb-2">
								Delete Account?
							</h3>

							<div className="bg-red-50 border border-red-100 rounded-lg p-3 mb-6">
								<p className="text-xs text-red-700 text-left">
									<span className="font-bold">Warning:</span> All your data, including profile, applications, and settings will be permanently removed.
								</p>
							</div>

							<div className="flex gap-3">
								<button
									className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 font-medium text-sm transition-colors"
									onClick={() => setShowDeleteConfirm(false)}
									disabled={isDeleting}
								>
									Cancel
								</button>
								<button
									className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white font-medium text-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
									onClick={deleteAccount}
									disabled={isDeleting}
								>
									{isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Yes, Delete"}
								</button>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Password Change Modal - Assuming it handles its own animation, or wrapped similarly */}
			{showPasswordModal && <ChangePasswordPopUp setShowPasswordModal={setShowPasswordModal} />}
		</motion.div>
	);
};

export default Settings;
