import { useState, useEffect } from "react";
import { getCookieValue } from "@/tools/getCookieValue";
import { userProfileData } from "@/api/auth";
import { client } from "@/api/client";
import { ChangePasswordPopUp } from "@/components/ChangePassword";
import { useNavigate } from "react-router-dom";
import { useGetProfileData, useDeleteProfile } from '../../hook/useProfile';

const CompanySettings = () => {
	const [formData, setFormData] = useState({
		company: "My Company",
		email: "company@example.com",
		phone_number: "+212 600000000",
		website: "https://example.com",
		industry: "",
		size: "",
		address: "",
		position: "",
		emailNotifications: true,
		jobAlerts: true,
	});

	const [showPasswordModal, setShowPasswordModal] = useState(false);
	const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const { profile } = useGetProfileData();
	const { deleteProfile, isPending } = useDeleteProfile();
	const navigate = useNavigate();
	// const csrf = getCookieValue("csrftoken");

	useEffect(() => {
		const fetchProfile = async () => {
			try {
				const data = await client();
				const RecData = data.recruiter;
				if (data) {
					setFormData((prev) => ({
						...prev,
						email: RecData.recruiter_profile.email || prev.email,
						phone_number: RecData.recruiter_profile.phone_number || prev.phone_number,
						company: RecData.company || prev.company,
						position: RecData.position || prev.position,
						website: RecData.website || prev.website,
						industry: RecData.industry || prev.industry,
						size: RecData.size || prev.size,
						address: RecData.address || prev.address,
					}));
					localStorage.setItem("company", JSON.stringify(data));
				}
			} catch (error) {
				console.error("Error fetching company profile:", error.message);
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

	const SubmitCompany = (e) => {
		e.preventDefault();

		console.log('data of recruiter : ', { recruiter: formData })

		const updateCompanyData = async () => {
			try {
				const data = await recruiter("PUT", formData);
				alert(data.message);
				localStorage.removeItem("company");
			} catch (error) {
				console.log("Error updating company profile:", error);
			}
		};

		updateCompanyData();
	};



	const SubmitAccount = (e) => {
		e.preventDefault();

		console.log('data of recruiter : ', { formData })

		const updateCompanyData = async () => {
			try {
				const data = await userProfileData("PUT", formData);
				const recData = await recruiter("PUT", { recruiter: formData });
				console.log(recData.message);
				console.log(data.message);
				localStorage.removeItem("company");
			} catch (error) {
				console.log("Error updating company profile:", error);
			}
		};
		updateCompanyData();
	};


	// Place your delete API function here (replace with real endpoint)
	const deleteAccount = async () => {
		// const csrfToken = getCookieValue("csrftoken");
		// if (csrfToken) {
		// 	config.headers["X-CSRFToken"] = csrfToken;
		// }
		deleteProfile(profile.id);
		// toast.success("Account deleted successfully");
		// try {
		// 	await deleteAccount(csrf);
		// 	toast.success("Account deleted. Logging out...");
		// 	// Redirect, reset, or dispatch logout here
		// } catch (error) {
		// 	toast.error("Failed to delete account");
		// }
		setIsDeleting(false);
		setShowDeleteConfirm(false);
		navigate('/home');
	};

	return (
		<div className="relative max-w-7xl w-full mx-auto px-6 py-6 font-[Montserrat]">
			<div className="w-full mx-auto space-y-6 pb-22">

				{/* Company Account Settings */}
				<div className="bg-white rounded-2xl shadow p-6">
					<h2 className="text-lg font-semibold text-gray-900 mb-6">
						Company Settings
					</h2>

					<form onSubmit={SubmitCompany} className="space-y-5">
						<div>
							<label className="block text-sm font-semibold text-gray-900 mb-1">
								Company Name
							</label>
							<input
								type="text"
								name="company"
								value={formData.company}
								onChange={handleInputChange}
								className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
							/>
						</div>

						<div>
							<label className="block text-sm font-semibold text-gray-900 mb-1">
								Email Address
							</label>
							<input
								type="email"
								name="email"
								value={formData.email}
								onChange={handleInputChange}
								className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
							/>
						</div>

						<div>
							<label className="block text-sm font-semibold text-gray-900 mb-1">
								Website
							</label>
							<input
								type="url"
								name="website"
								value={formData.website}
								onChange={handleInputChange}
								className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
							/>
						</div>

						<div className="grid grid-cols-2 gap-4">
							<div>
								<label className="block text-sm font-semibold text-gray-900 mb-1">
									Industry
								</label>
								<input
									type="text"
									name="industry"
									value={formData.industry}
									onChange={handleInputChange}
									className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
								/>
							</div>

							<div>
								<label className="block text-sm font-semibold text-gray-900 mb-1">
									Company Size
								</label>
								<input
									type="text"
									name="size"
									value={formData.size}
									onChange={handleInputChange}
									className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
								/>
							</div>
						</div>

						<div>
							<label className="block text-sm font-semibold text-gray-900 mb-1">
								Address
							</label>
							<input
								type="text"
								name="address"
								value={formData.address}
								onChange={handleInputChange}
								className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
							/>
						</div>

						<button
							type="submit"
							className="bg-primary-500 hover:bg-orange-600 text-white px-4 py-2 rounded-sm cursor-pointer"
						>
							Save Changes
						</button>
					</form>
				</div>


				{/* Acount Settings */}
				<div className="bg-white rounded-2xl shadow p-6">
					<h2 className="text-lg font-semibold text-gray-900 mb-6">
						Account Settings
					</h2>

					<form onSubmit={SubmitAccount} className="space-y-5">
						<div>
							<label className="block text-sm font-semibold text-gray-900 mb-1">
								Email Address
							</label>
							<input
								type="email"
								name="email"
								value={formData.email}
								onChange={handleInputChange}
								className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
							/>
						</div>
						<div>
							<label className="block text-sm font-semibold text-gray-900 mb-1">
								Your Postion
							</label>
							<input
								type="text"
								name="position"
								value={formData.position}
								onChange={handleInputChange}
								className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
							/>
						</div>

						<div>
							<label className="block text-sm font-semibold text-gray-900 mb-1">
								Phone Number
							</label>
							<input
								type="tel"
								name="phone_number"
								value={formData.phone_number}
								onChange={handleInputChange}
								className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-sm text-gray-700 focus:outline-none"
							/>
						</div>

						{/* Password Change */}
						<div className="flex items-end gap-4">
							<div className="flex flex-col">
								<label className="block text-sm font-semibold text-gray-900 mb-1">
									Password
								</label>
								<input
									type="text"
									name="password"
									value="***********"
									disabled
									className="text-gray-700 font-bold text-center text-xl px-4 py-1 bg-gray-100 border border-gray-300 rounded-sm"
								/>
							</div>
							<button
								type="button"
								onClick={() => setShowPasswordModal(true)}
								className="px-4 py-2 border border-primary-500 text-primary-500 rounded-sm hover:bg-orange-50 cursor-pointer"
							>
								Change Password
							</button>
						</div>

						<button
							type="submit"
							className="bg-primary-500 hover:bg-orange-600 text-white px-4 py-2 rounded-sm cursor-pointer"
						>
							Save Changes
						</button>
					</form>
				</div>

				{/* Notifications Settings */}
				<div className="bg-white rounded-2xl shadow p-6">
					<h2 className="text-lg font-semibold text-gray-900 mb-6">
						Notifications Settings
					</h2>

					<div className="flex items-center justify-between py-4 border-b border-gray-200">
						<div>
							<p className="font-semibold text-gray-900">Email Notifications</p>
							<p className="text-sm text-gray-500">
								Receive email updates about applicants & activity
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
							<div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-primary-500 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
						</label>
					</div>

					{/* <div className="flex items-center justify-between py-4">
					<div>
					<p className="font-semibold text-gray-900">Job Alerts</p>
					<p className="text-sm text-gray-500">
						Receive alerts about matching candidates
					</p>
					</div>
					<label className="relative inline-flex items-center cursor-pointer">
					<input
						type="checkbox"
						name="jobAlerts"
						checked={formData.jobAlerts}
						onChange={handleInputChange}
						className="sr-only peer"
					/>
					<div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-primary-500 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
					</label>
				</div> */}
				</div>

				{/* Delete Account */}
				<div className="bg-white rounded-2xl shadow p-6 border-2 border-red-500 flex items-center justify-between">
					<div className="flex items-center gap-3">
						<img src="/assets/icons/danger.svg" className="w-12 h-12" loading="lazy"/>
						<div>
							<p className="text-red-500 font-semibold">Delete Company Account</p>
							<p className="text-sm text-gray-500">
								Permanently delete your company account and all associated data
							</p>
						</div>
					</div>
					<button
						className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-sm cursor-pointer"
						onClick={() => setShowDeleteConfirm(true)}
					>
						Delete Account
					</button>
				</div>
			</div>
			{/* DELETE ACCOUNT CONFIRM MODAL */}
			{showDeleteConfirm && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
					<div className="bg-white rounded-xl shadow-lg p-8 max-w-sm mx-auto text-center">
						<img src="/assets/icons/danger.svg" className="w-12 h-12 mx-auto mb-3" loading="lazy"/>
						<h3 className="text-lg font-bold text-red-600 mb-2">
							Confirm Account Deletion
						</h3>
						<p className="text-gray-600 mb-6">
							This action is <span className="font-semibold text-red-500">permanent</span>. All your account data will be deleted.<br />
							Are you sure you want to continue?
						</p>
						<div className="flex justify-center gap-3">
							<button
								className="px-6 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
								onClick={() => setShowDeleteConfirm(false)}
								disabled={isDeleting}
							>
								Cancel
							</button>
							<button
								className="px-6 py-2 rounded-md bg-red-600 text-white font-bold hover:bg-red-700 transition disabled:opacity-50"
								onClick={() => deleteAccount()}
								disabled={isDeleting}
							>
								{isDeleting ? "Deleting..." : "Yes, delete"}
							</button>
						</div>
					</div>
				</div>
			)}
			{/* Password Change Modal */}
			{showPasswordModal && (
				<ChangePasswordPopUp setShowPasswordModal={setShowPasswordModal} />
			)}
		</div>
	);
};

export default CompanySettings;
