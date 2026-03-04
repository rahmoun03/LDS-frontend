import instance from './axiosConfig';
import { getCookieValue } from "@/tools/getCookieValue";
import { useGetAccessToken } from '../store/useAccessToken'
import { useCandidateUserStore } from '../store/UserStore'
// import { DeleteProfile } from 'hook/useProfile';


export async function registerUser({ email, password, first_name, last_name, role }) {
	try {
		// instance.interceptors.request.use(config => {
		// 	const csrfToken = getCookieValue("csrftoken");
		// 	if (csrfToken) {
		// 		config.headers["X-CSRFToken"] = csrfToken;
		// 	}
		// 	return config;
		// });
		const response = await instance.post('/auth/register/', {
			email,
			password,
			first_name,
			last_name,
			role
		});
		return response.data;
	} catch (error) {
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
};

export async function loginUser({ email, password }) {
	try {
		const response = await instance.post('/auth/login/', {
			email,
			password,
		});

		// const access = response.headers.get('Jwt-Access');
		// const refresh = response.headers.get('Jwt-Refresh');
		// const csrftoken = response.headers.get('csrftoken');

		// console.log('access : ', access)
		// console.log('refresh : ', refresh)
		// console.log('csrftoken : ', csrftoken)

		// document.cookie = `jwt_access=${access}; path=/; max-age=3600; Secure; SameSite=None`;
		// document.cookie = `jwt_refresh=${refresh}; path=/; max-age=604800; Secure; SameSite=None`;
		// document.cookie = `csrftoken=${csrftoken}; path=/; max-age=604800; Secure; SameSite=None`;

		return response.data;
	} catch (error) {
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
};

export async function loginGoogle(role) {
	try {
		console.log('role wtfffffffffff', role);

		const response = await instance.post('/auth/Oauth2/', {
			role,
		});
		const data = response.data;
		// Open popup
		const popup = window.open(
			data.auth_url,
			"_self"
		);
		return data;
	} catch (error) {
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
};

export async function userProfileData(
	method = 'GET',
	{ first_name, last_name, email, phone_number, avatar, profile_completed, company, position } = {}
) {

	console.log('userProfileData called!!');
	console.log('CSRF: ', getCookieValue('csrftoken'));

	try {
		let response;
		instance.interceptors.request.use(config => {
			const csrfToken = getCookieValue("csrftoken");
			if (csrfToken) {
				config.headers["X-CSRFToken"] = csrfToken;
			}
			return config;
		});

		if (method.toUpperCase() === 'PUT') {
			response = await instance.put('/auth/profile/', {
				first_name,
				last_name,
				email,
				profile_completed,
				phone_number,
				company,
				position,
				avatar
			});
		} else if (method.toUpperCase() === 'GET') {
			response = await instance.get('/auth/profile/');
		} else {
			throw new Error(`Unsupported HTTP method: ${method}`);
		}

		console.log('user profile data:', response.data);
		return response.data;
	} catch (error) {
		const serverError = error.response?.data?.error || error.response?.data?.message;
		throw new Error(serverError || error.message || 'An unknown error occurred');
	}
}


export const getProfileData = async () => {
	try {
		const response = await instance.get('/auth/profile/');
		return response.data
	} catch (error) {

	}
}

export const deleteUser = async (id) => {
	try {
		const csrfToken = getCookieValue("csrftoken");
		// if (csrfToken) {
		// 	instance.defaults.headers["X-CSRFToken"] = csrfToken;
		// }
		const response = await instance.delete(`/auth/delete-user/${id}`,
			{ headers: { 'X-CSRFToken': csrfToken } }
		);
		return response.data
	} catch (error) {
		console.log('error deleting profile', error);
	}
};

export async function putAvatar(avatar) {
	try {
		instance.interceptors.request.use(config => {
			const csrfToken = getCookieValue("csrftoken");
			if (csrfToken) {
				config.headers["X-CSRFToken"] = csrfToken;
			}
			return config;
		});
		const dataToSend = new FormData();
		dataToSend.append('avatar', avatar)
		const response = await instance.put('/auth/avatar/', dataToSend, {
			headers: {
				'Content-Type': 'multipart/form-data'
			}
		});
		return response.data;
	} catch (error) {
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
};

export async function changePassword(current_password, new_password) {
	try {
		// instance.interceptors.request.use(config => {
		// 	const csrfToken = getCookieValue("csrftoken");
		// 	if (csrfToken) {
		// 		config.headers["X-CSRFToken"] = csrfToken;
		// 	}
		// 	return config;
		// });

		const response = await instance.post('/auth/change-password/', { current_password, new_password });
		return response.data;

	} catch (error) {
		console.log('400 : ', error.response?.data);

		if (error.response?.data?.errors) {
			const errs = error.response.data.errors
			const errors = errs.map(
				err => new Error(err)
			);
			console.log('errors :', errors);
			throw errors;
		} else {
			throw new Error('Unexpected error');
		}
	}
};


// POST https://lds-test.laedxdigitalstudio.com/api/auth/reset-token-decode/

// {
//     "uidb64": "c2FsaW1pb21AZ21haWwuY29t",
//     "token": "czz9wc-fb334a012b53d60a9244220f2f0b86c0"
// }


export async function CreatePassword(uidb64, token, new_password) {
	try {
		const response = await instance.post(`/auth/reset-password/${uidb64}/${token}/`, { new_password: new_password });
		return response.data;
	} catch (error) {
		console.log('400 : ', error.response);
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
}

export async function verifyResetToken(uidb64, token) {
	try {
		const response = await instance.post('/auth/reset-token-decode/', { uidb64: uidb64, token: token });
		return response.data;
	} catch (error) {
		console.log('400 : ', error.response);
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
}

export async function resetPassword(email) {
	try {

		const response = await instance.post('/auth/reset-password/', { email: email });
		return response.data;
	} catch (error) {
		console.log('400 : ', error.response);
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
};


export async function RefreshToken() {
	// const { getAccess, clearAccess } = useGetAccessToken()

	try {
		await instance.get('/auth/refresh/')
		// console.log("call refreash whene access expired :", access)
		// clearAccess()
		// getAccess(access);
	} catch (err) {
		console.log(err.res);
	}
}


export const logoutUser = () => {
	// const {access , clearAccess} = useGetAccessToken()


	useGetAccessToken.getState().clearAccess();
	useCandidateUserStore.getState().clearUser();

	localStorage.removeItem('activeSection');
	localStorage.removeItem('me');
	localStorage.removeItem('sidebar-collapsed');
	document.cookie = "jwt_access" + '=;expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
	document.cookie = "jwt_refresh" + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
	document.cookie = "csrftoken" + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
};


export async function resendVerificationEmail(email) {
	try {
		const response = await instance.post('/auth/send-verification-email/', { email: email });
		return response.data;
	} catch (error) {
		console.log('400 : ', error.response);
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
};


export async function verifyEmail(token) {
	try {
		const response = await instance.get(`/auth/verify-email/${token}/`);
		return response.data;
	} catch (error) {
		console.log('400 : ', error.response);
		if (error.response && error.response.data && error.response.data.error) {
			throw new Error(error.response.data.error);
		}
		throw new Error('Unexpected error');
	}
}

export async function getEmailFromToken(token) {
	try {
		const response = await instance.post('/auth/get-email-from-token/', { token: token });
		return response.data.email;
	} catch (err) {
		console.log('400 : ', err.response);
		if (err.response && err.response.data && err.response.data.error) {
			throw new Error(err.response.data.error);
		}
		throw new Error('Unexpected error');
	}
}
