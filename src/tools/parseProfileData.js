export function parseProfileData(data) {
	const baseURL = `http://${window.location.host}`;
	const userData = data.user;

	const fullName = `${userData.first_name} ${userData.last_name}`;

	const user = {
		name: fullName,
		title: data.resume?.roles?.[0]?.name || "Software Developer", // fallback
		location: data.location || "Unknown",
		phone_number: data.phone_number || "N/A",
		email: userData.email,
		avatar: userData.avatar
		? `http://${window.location.host}${userData.avatar}`
		: `/images/avatars/userData.png`,
		about:
		data.bio ||
		"Passionate developer with experience in various technologies and full-stack project delivery.",
	};

	const experiences = (data.resume?.experiences || []).map((exp) => ({
		id: exp.id,
		position: exp.position || "Unknown Title",
		company: exp.company || "Unknown Company",
		start_date: exp.start_date,
		end_date: exp.end_date || null,
		description: exp.description || "",
	}));

	const educations = (data.resume?.educations || []).map((edu) => ({
		id: edu.id,
		degree: edu.degree,
		school: edu.school,
		start_date: edu.start_date,
		end_date: edu.end_date || null ,
		description: edu.description,
	}));

	const skills = (data.resume?.skills || []).map((skill) => ({
		name: skill.name,
		id: skill.id
	}));

	const languages = (data.resume?.languages || []).map((lang) => ({
		id: lang.id,
		name: lang.name,
		level: lang.level || 'advanced',
		percentage: lang.percentage || 90,
	}));

	const certifications = (data.resume?.certifications || []).map((cert) => ({
		id: cert.id || Date.now(),
		name: cert.name,
		issuer: cert.issuer,
	}));

	const projects = (data.resume?.projects || []).map((project) => ({
		id: project.id || Date.now(),
		name: project.name || "",
		description : project.description || "",
	}));

	return {
		user,
		experiences,
		projects,
		educations,
		skills,
		languages,
		certifications,
	};
}
