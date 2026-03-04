import instance from './axiosConfig';

// export const getApplications = async () => {
//     try {
//         const response = await instance.get('/api/applications/');
//         return response.data;
//     } catch (e) {
//         if (e.response && e.response.data && e.response.data.error) {
//             throw new Error(e.response.data.error);
//         }
//         throw new Error('Unexpected error');
//     }
// }

// export const applyForJob = async (jobId, payload) => {
//     try {
//         const response = await instance.post(`/api/applications/apply/${jobId}/`, {
//             ...payload
//         });
//         return response.data;
//     } catch (e) {
//         if (e.response && e.response.data && e.response.data.error) {
//             throw new Error(e.response.data.error);
//         }
//         throw new Error('Unexpected error');
//     }
// }

export const applications = async ({ method = 'GET', data, id }) => {
    let res;
    const url = `/applications/${id ?? ''}`;
    try {
        if (method === 'POST') {
            res = await instance.post(url, data);
        } else if (method === 'PUT') {
            res = await instance.put(url, data);
        } else {
            res = await instance.get(url);
        }
        return res.data;
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Application request failed');
    }
}


export const getApplications = async () => {
    try {
        const res = await instance.get('/applications/');
        return res.data;
    } catch (error) {
        console.log('Error fetching applications:', error);
        throw error;
    }
}

export const ApplicationsByUser = async (userId) => {
    try {
        const res = await instance.get(`/applications/${userId}/`);
        return res.data;
    } catch (error) {
        console.log('Error fetching applications:', error);
        throw error;
    }
}

export const getApplicationByid = async (id) => {
    try {
        const url = `/applications/${id}`;
        const res = await instance.get(url)
        return res.data;
    } catch (error) {
        console.log('recruiter/suggested-candidates', error)
    }
}


export const ApplyToApplication = async (id) => {
    try {
        // job_id
        const res = await instance.post(`/applications/${id}/`)
        return res.data;
    } catch (error) {
        console.log('Error posting application:', error);
        throw error;
    }
}

// export const SuggProfile = async () => {
//     try {
//         const res = await instance.get('/recruiter/suggested-candidates')
//         return res.data;
//     } catch (error) {
//         console.log('recruiter/suggested-candidates', error)
//     }
// }