import React, { useEffect, useState } from 'react';
import ProfileCard from './component/ProfileCard';
import ProfileSection from '../../components/profile/ProfileSection';
import ExperienceItem from '../../components/profile/ExperienceItem';
import EducationItem from '../../components/profile/EducationItem';
import SkillTag from '../../components/profile/SkillTag';
import LanguageProgress from '../../components/profile/LanguageProgress';
import CertificationItem from '../../components/profile/CertificationItem';
import ProjectItem from '../../components/profile/ProjectItem';
import { parseProfileData } from '../../tools/parseProfileData';
import PopupModal from "@/components/profile/PopupModal";
import PButtons from '@/components/ui/Buttons'
import { candidateMe } from '@/api/candidate';
import { updateResume } from '@/api/resume';
import LanguageSelector from './component/LanguageSelector'
import SkillSelector from './component/SkillSelector'
import DeleteModal from './component/DeleteModal'
import { SelectionLists } from '@/api/selectionData'
import { storeVerified } from '../../store/isVerifie'
import { m } from 'framer-motion';

const URL = `${window.location.origin}/api/`;

const Profile = () => {
	const [profileData, setProfileData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [skillsList, setSkillsList] = useState([]);
	const [languages, setLanguages] = useState([]);
	// const verify = storeVerified((e) => e.verify);
	const user_id = storeVerified((e) => e.id);
	const [modalOpen, setModalOpen] = useState(false);
	const [modalTitle, setModalTitle] = useState("");
	const [modalContent, setModalContent] = useState(null);
	// console.log("this is the verfity type :: ", verify)
	const openModal = (title, form) => {
		setModalTitle(title);
		setModalContent(form);
		setModalOpen(true);
	};

	const closeModal = () => {
		setModalOpen(false);
		setModalContent(null);
	};


	useEffect(() => {
		const fetchCandidateData = async () => {
			try {
				const json = await candidateMe('GET');
				console.log('API Response:', json);
				if (json.success) {
					const parsedData = parseProfileData(json.data);
					console.log('Parsed Data:', parsedData);
					setProfileData(parsedData);
				} else {
					setError('Failed to fetch candidate data');
				}
			} catch (err) {
				console.error('Fetch error:', err);
				setError(err.message || 'An error occurred while getting profile data.');
			} finally {
				setLoading(false);
			}
		};

		const getSelectionData = async () => {
			try {
				const data = await SelectionLists();
				console.log("selection data : ", data);
				setSkillsList(data.skills);
				setLanguages(data.languages);
			} catch (err) {
				console.log('list of Data : ', err)
			}
		}
		getSelectionData();
		fetchCandidateData();
	}, []);

	const handleAddExperience = () => {
		console.log('Add experience clicked');

		let isCurrent = false;
		let isLoading = false;

		const handleCheckboxChange = (e) => {
			isCurrent = e.target.checked;
			// Disable end_date field in real-time
			const endDateInput = document.querySelector('#end_date_input');
			if (endDateInput) {
				endDateInput.disabled = isCurrent;
				if (isCurrent) endDateInput.value = ''; // clear value if checked
			}
		};

		const handleSubmit = async (e) => {
			e.preventDefault();

			if (isLoading) return;
			isLoading = true;

			const formData = new FormData(e.target);

			// Build experience object
			const newExperience = {
				id: Date.now(),
				position: formData.get('position'),
				company: formData.get('company'),
				start_date: formData.get('start_date'),
				end_date: formData.get('currently_working') ? null : formData.get('end_date'),
				description: formData.get('description'),
				currently_working: formData.get('currently_working') ? true : false
			};

			let experiences = structuredClone(profileData?.experiences);
			console.log('current experiences : ', experiences);

			experiences.push(newExperience);

			try {
				// Send to backend
				const res = await updateResume({ experiences });
				console.log('Experience saved:', res);

				const experiencesRes = (res["resume Details"]?.experiences || []).map((exp) => ({
					position: exp.position || "Unknown Title",
					company: exp.company || "Unknown Company",
					start_date: exp.start_date,
					end_date: exp.end_date || null,
					description: exp.description || "",
				}));
				// Optional: refresh data or close modal
				setProfileData((prev) => ({ ...prev, experiences: experiencesRes }));
				closeModal();
			} catch (err) {
				console.error('Error saving experience:', err);
			} finally {
				isLoading = true;
			}
		};

		openModal(
			"Add Experience",
			<form
				onSubmit={handleSubmit}
				className="text-black font-[Montserrat] space-y-4"
			>
				<input
					type="text"
					name="position"
					placeholder="Job Title"
					className="w-full border p-2 rounded"
					required
				/>
				<input
					type="text"
					name="company"
					placeholder="Company"
					className="w-full border p-2 rounded"
					required
				/>
				<div className="flex gap-4">
					<input
						type="date"
						name="start_date"
						className="w-1/2 border p-2 rounded"
						required
					/>
					<input
						type="date"
						name="end_date"
						className="w-1/2 border p-2 rounded"
					/>
				</div>
				<div className="flex items-center gap-2">
					<input
						type="checkbox"
						name="currently_working"
						id="currently_working"
						className="w-4 h-4"
						onChange={handleCheckboxChange}
					/>
					<label htmlFor="currently_working" className="text-sm">
						I currently work here
					</label>
				</div>
				<textarea
					name="description"
					placeholder="Description"
					className="w-full border p-2 rounded h-24"
				></textarea>
				<button
					type="submit"
					disabled={isLoading}
					className={`px-4 py-2 rounded-lg font-bold text-lg transition-colors duration-200 ${isLoading
						? 'bg-gray-400 cursor-not-allowed'
						: 'bg-primary-500 text-white hover:bg-[#E04B00]'
						}`}
				>
					{isLoading ? 'Saving...' : 'Save'}
				</button>
			</form>
		);
	};


	const handleAddProject = () => {
		console.log('Add project clicked');

		let isLoading = false;

		const handleSubmit = async (e) => {
			e.preventDefault();

			if (isLoading) return;
			isLoading = true;

			const formData = new FormData(e.target);

			const newProject = {
				id: Date.now(),
				name: formData.get('name'),
				description: formData.get('description')
			};

			// Clone existing project data
			let projects = structuredClone(profileData?.projects || []);
			console.log('current projects : ', projects);

			projects.push(newProject);

			try {
				// Send to backend
				const res = await updateResume({ projects });
				console.log('Project saved:', res);

				// Map backend data to UI
				const projectsRes = (res["resume Details"]?.projects || []).map((proj) => ({
					name: proj.name || "Untitled Project",
					description: proj.description || ""
				}));

				// Update state
				setProfileData((prev) => ({ ...prev, projects: projectsRes }));
				closeModal();
			} catch (err) {
				console.error('Error saving project:', err);
			} finally {
				isLoading = false;
			}
		};

		openModal(
			"Add Project",
			<form onSubmit={handleSubmit} className="text-black font-[Montserrat] space-y-4">
				<input
					type="text"
					name="name"
					placeholder="Project Name"
					className="w-full border p-2 rounded"
					required
				/>
				<textarea
					name="description"
					placeholder="Project Description"
					className="w-full border p-2 rounded h-24"
					required
				></textarea>
				<button
					type="submit"
					disabled={isLoading}
					className={`px-4 py-2 rounded-lg font-bold text-lg transition-colors duration-200 ${isLoading
						? 'bg-gray-400 cursor-not-allowed'
						: 'bg-primary-500 text-white hover:bg-[#E04B00]'
						}`}
				>
					{isLoading ? 'Saving...' : 'Save'}
				</button>
			</form>
		);
	};


	const handleAddEducation = () => {
		console.log('Add education clicked');

		let isCurrent = false;
		let isLoading = false;

		const handleCheckboxChange = (e) => {
			isCurrent = e.target.checked;
			// Disable end_date field in real-time
			const endDateInput = document.querySelector('#end_date_input');
			if (endDateInput) {
				endDateInput.disabled = isCurrent;
				if (isCurrent) endDateInput.value = '';
			}
		};

		const handleSubmit = async (e) => {
			e.preventDefault();

			if (isLoading) return;
			isLoading = true;

			const formData = new FormData(e.target);

			const newEducation = {
				id: Date.now(),
				degree: formData.get('degree'),
				description: formData.get('description'),
				school: formData.get('school'),
				start_date: formData.get('start_date'),
				end_date: formData.get('currently_working') ? null : formData.get('end_date'),
			};

			// Clone existing education data
			let educations = structuredClone(profileData?.educations || []);
			console.log('current education : ', educations);

			educations.push(newEducation);

			try {
				// Send to backend
				const res = await updateResume({ educations });
				console.log('Education saved:', res);

				// Map backend data to UI
				const educationsRes = (res["resume Details"]?.educations || []).map((edu) => ({
					degree: edu.degree || "Unknown Degree",
					school: edu.school || "Unknown School",
					start_date: edu.start_date,
					end_date: edu.end_date || null,
					description: edu.description || "No description provided"
				}));

				// Update state
				setProfileData((prev) => ({ ...prev, educations: educationsRes }));
				closeModal();
			} catch (err) {
				console.error('Error saving education:', err);
			} finally {
				isLoading = false;
			}
		};

		openModal(
			"Add Education",
			<form onSubmit={handleSubmit} className="text-black font-[Montserrat] space-y-4">
				<input
					type="text"
					name="degree"
					placeholder="Degree"
					className="w-full border p-2 rounded"
					required
				/>
				<input
					type="text"
					name="school"
					placeholder="School"
					className="w-full border p-2 rounded"
					required
				/>
				<div className="flex gap-4">
					<input
						type="date"
						name="start_date"
						className="w-1/2 border p-2 rounded"
						required
					/>
					<input
						type="date"
						name="end_date"
						className="w-1/2 border p-2 rounded"
					/>
				</div>
				<div className="flex items-center gap-2">
					<input
						type="checkbox"
						name="currently_working"
						id="currently_working"
						className="w-4 h-4"
						onChange={handleCheckboxChange}
					/>
					<label htmlFor="currently_working" className="text-sm">
						I currently work here
					</label>
				</div>
				<textarea
					name="description"
					placeholder="Description"
					className="w-full border p-2 rounded h-24"
				></textarea>
				<button
					type="submit"
					disabled={isLoading}
					className={`px-4 py-2 rounded-lg font-bold text-lg transition-colors duration-200 ${isLoading
						? 'bg-gray-400 cursor-not-allowed'
						: 'bg-primary-500 text-white hover:bg-[#E04B00]'
						}`}
				>
					{isLoading ? 'Saving...' : 'Save'}
				</button>
			</form>
		);
	};


	const handleEditSkills = () => {
		console.log("Edit skills clicked");

		// const allSkills = [
		// 	"JavaScript",
		// 	"Python",
		// 	"React",
		// 	"Node.js",
		// 	"Django",
		// 	"CSS",
		// 	"HTML",
		// 	"TypeScript",
		// 	"SQL",
		// 	"Java"
		// ];

		let isLoading = false;

		const handleSubmit = async (selected) => {
			if (isLoading) return;
			isLoading = true;

			console.log("Final skills array to save:", selected);

			const updatedSkills = selected.map(name => ({
				id: Date.now() + Math.random(),
				name
			}));

			try {
				const res = await updateResume({ skills: updatedSkills });
				console.log("Skills saved:", res);

				const mapped = (res["resume Details"]?.skills || []).map(skill => ({
					id: skill.id || Date.now(),
					name: skill.name || "Unnamed Skill"
				}));

				setProfileData(prev => ({ ...prev, skills: mapped }));
				closeModal();
			} catch (err) {
				console.error("Error saving skills:", err);
			} finally {
				isLoading = false;
			}
		};

		const preselected = profileData?.skills?.map(s => s.name) || [];

		openModal(
			"Edit Skills",
			<SkillSelector
				onSave={handleSubmit}
				allSkills={skillsList}
				isLoading={isLoading}
				closeModal={closeModal}
				preselected={preselected}
			/>
		);
	};

	const handleEditLanguages = () => {
		console.log("Edit languages clicked");

		const allLanguages = [
			"English",
			"French",
			"Spanish",
			"German",
			"Arabic",
			"Chinese",
			"Japanese",
			"Portuguese",
			"Russian",
			"Italian"
		];

		let isLoading = false;

		const handleSubmit = async (selected) => {
			if (isLoading) return;
			isLoading = true;

			console.log("Final languages array to save:", selected);

			const updatedLanguages = selected.map(name => ({
				id: Date.now() + Math.random(),
				name,
				level: "advanced",
				percentage: 90
			}));

			try {
				const res = await updateResume({ languages: updatedLanguages });
				console.log("Languages saved:", res);

				const mapped = (res["resume Details"]?.languages || []).map(lang => ({
					id: lang.id || Date.now(),
					name: lang.name || "Unnamed Language",
					level: lang.level || "advanced",
					percentage: lang.percentage || 90
				}));

				setProfileData(prev => ({ ...prev, languages: mapped }));
				closeModal();
			} catch (err) {
				console.error("Error saving languages:", err);
			} finally {
				isLoading = false;
			}
		};

		const preselected = profileData?.languages?.map(l => l.name) || [];

		openModal(
			"Edit Languages",
			<LanguageSelector
				onSave={handleSubmit}
				allLanguages={allLanguages}
				isLoading={isLoading}
				closeModal={closeModal}
				preselected={preselected}
			/>
		);
	};



	const handleAddCertification = () => {
		console.log('Add certification clicked');
		// Add your logic here
	};


	// Reusable delete handler
	const handleDeleteItem = (item, key, displayField) => {
		if (!profileData[key]) return;

		const confirmDelete = window.confirm(
			`Are you sure you want to delete "${item[displayField] || 'this item'}"?`
		);

		if (!confirmDelete) return;

		// Filter out the item
		const updatedList = profileData[key].filter((i) => i.id !== item.id);

		console.log('new ', [key], ' list :==> ', updatedList);

		// Update backend
		updateResume({ [key]: updatedList })
			.then((res) => {
				console.log(`${key} deleted successfully`, res);
				setProfileData((prev) => ({ ...prev, [key]: updatedList }));
			})
			.catch((err) => console.error(`Error deleting ${key}:`, err));
	};


	const handleEditItem = (item, key, title, fields) => {
		// fields = array of {name, placeholder, type} to build form inputs dynamically
		const handleSubmit = async (e) => {
			e.preventDefault();

			const formData = new FormData(e.target);
			const updatedItem = { ...item };


			fields.forEach(f => {
				updatedItem[f.name] = formData.get(f.name);
			});


			const updatedList = profileData[key].map((i) => {

				console.log("ID's : ", i.id + " " + item.id);
				if (i.id === item.id) {
					if (updatedItem.end_date?.length === 0)
						updatedItem.end_date = null
					return updatedItem
				}
				else return i
			});

			if (updatedList)

				console.log(`update item : `, updatedItem);

			try {
				const res = await updateResume({ [key]: updatedList });
				console.log(`${key} updated`, res);
				setProfileData((prev) => ({ ...prev, [key]: updatedList }));
				closeModal();
			} catch (err) {
				console.error(`Error updating ${key}:`, err);
			}
		};

		openModal(
			`Edit ${title}`,
			<form onSubmit={handleSubmit} className="text-black font-[Montserrat] space-y-4">
				{fields.map(f => (
					f.type === "textarea" ? (
						<textarea
							key={f.name}
							name={f.name}
							defaultValue={item[f.name] || ""}
							placeholder={f.placeholder}
							className="w-full border p-2 rounded h-24"
							required={f.required ?? false}
						/>
					) : (
						<input
							key={f.name}
							type={f.type}
							name={f.name}
							defaultValue={item[f.name] || ""}
							placeholder={f.placeholder}
							className="w-full border p-2 rounded"
							required={f.required ?? false}
						/>
					)
				))}
				<button
					type="submit"
					className="px-4 py-2 rounded-lg font-bold text-lg bg-primary-500 text-white hover:bg-[#E04B00]"
				>
					Save
				</button>
			</form>
		);
	};


	if (loading) {
		return (
			<div className="min-h-screen bg-[#D9D9D9] flex items-center justify-center w-full">
				<div className="text-[#1F325A] text-xl">Loading...</div>
			</div>
		);
	}

	// if (error) {
	// 	return (
	// 		<div className="min-h-screen bg-[#D9D9D9] flex items-center justify-center w-full">
	// 			<div className="text-[#E84435] text-xl">{error}</div>
	// 		</div>
	// 	);
	// }

	if (!profileData) {
		return (
			<div className="min-h-screen bg-[#D9D9D9] flex items-center justify-center w-full">
				<div className="text-[#1F325A] text-xl">No profile data available</div>
			</div>
		);
	}

	return (
		<div className="relative w-full mx-auto px-6 py-6">
			<ProfileCard user={profileData.user} bio={profileData.user?.about || 'No bio available'} />
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-22 ">
				<div className="lg:col-span-2 space-y-6">
					<ProfileSection title="Experience" onAddClick={handleAddExperience}>
						<div className="space-y-6">
							{profileData.experiences?.length > 0 ? (
								profileData.experiences.map((experience, index) => (
									<ExperienceItem
										key={experience.id}
										experience={experience}
										onEdit={(exp) => handleEditItem(exp, "experiences", "Experience", [
											{ name: "position", placeholder: "Position", type: "text", required: true },
											{ name: "company", placeholder: "Company", type: "text", required: true },
											{ name: "start_date", placeholder: "Start Date", type: "date", required: true },
											{ name: "end_date", placeholder: "End Date", type: "date" },
											{ name: "description", placeholder: "Description", type: "textarea" },
										])}
										onDelete={(exp) => handleDeleteItem(exp, "experiences", "position")}
									/>
								))
							) : (
								<p className="text-gray-500">No experience entries available.</p>
							)}
						</div>
					</ProfileSection>
					<ProfileSection title="Projects" onAddClick={handleAddProject}>
						<div className="space-y-6">
							{profileData.projects?.length > 0 ? (
								profileData.projects.map((project, index) => (
									<ProjectItem
										key={index}
										project={project}
										onEdit={(proj) => handleEditItem(proj, "projects", "Project", [
											{ name: "name", placeholder: "Project Name", type: "text", required: true },
											{ name: "description", placeholder: "Description", type: "textarea" },
										])}
										onDelete={(proj) => handleDeleteItem(proj, "projects", "name")}
									/>
								))
							) : (
								<p className="text-gray-500">No projects available.</p>
							)}
						</div>
					</ProfileSection>
					<ProfileSection title="Education" onAddClick={handleAddEducation}>
						<div className="space-y-6">
							{profileData.educations?.length > 0 ? (
								profileData.educations.map((education, index) => (
									<EducationItem
										key={education.id}
										education={education}
										onEdit={(edu) => handleEditItem(edu, "educations", "Education", [
											{ name: "degree", placeholder: "Degree", type: "text", required: true },
											{ name: "school", placeholder: "School", type: "text", required: true },
											{ name: "start_date", placeholder: "Start Date", type: "date", required: true },
											{ name: "end_date", placeholder: "End Date", type: "date" },
											{ name: "description", placeholder: "Description", type: "textarea" },
										])}
										onDelete={(edu) => handleDeleteItem(edu, "educations", "degree")}
									/>
								))
							) : (
								<p className="text-gray-500">No education entries available.</p>
							)}
						</div>
					</ProfileSection>
				</div>
				<div className="space-y-6">
					<ProfileSection title="Skills" onEditClick={handleEditSkills} showAddButton={false} showEditeButton={true} >
						<div className="flex flex-wrap gap-2">
							{profileData.skills?.length > 0 ? (
								profileData.skills.map((skill, index) => (
									<SkillTag key={index} skill={skill.name} />
								))
							) : (
								<p className="text-gray-500">No skills available.</p>
							)}
						</div>
					</ProfileSection>
					<ProfileSection title="Languages" onEditClick={handleEditLanguages} showAddButton={false} showEditeButton={true}>
						<div className="space-y-4">
							{profileData.languages?.length > 0 ? (
								profileData.languages.map((language, index) => (
									<LanguageProgress
										key={index}
										name={language.name || 'N/A'}
										level={language.level || 'N/A'}
										percentage={language.percentage || 0}
									/>
								))
							) : (
								<p className="text-gray-500">No languages available.</p>
							)}
						</div>
					</ProfileSection>
					{/* <ProfileSection title="Certifications" onAddClick={handleAddCertification}>
						<div className="space-y-4">
							{profileData.certificationsData?.length > 0 ? (
								profileData.certificationsData.map((certification, index) => (
									<CertificationItem key={index} certification={certification} />
								))
							) : (
								<p className="text-gray-500">No certifications available.</p>
							)}
						</div>
					</ProfileSection> */}
				</div>
			</div>
			<PopupModal title={modalTitle} isOpen={modalOpen} onClose={closeModal}>
				{modalContent}
			</PopupModal>
		</div>
	);
};

export default Profile;