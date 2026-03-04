import instance from './axiosConfig';
import { getCookieValue } from "@/tools/getCookieValue";
import toast from 'react-hot-toast';


export async function client(
    method = 'GET',
    { company, position, website } = {}
) {
    try {
        let res;
        const url = '/client/';
        // instance.interceptors.request.use(config => {
        //     const csrfToken = getCookieValue("csrftoken");
        //     if (csrfToken) {
        //         config.headers["X-CSRFToken"] = csrfToken;
        //     }
        //     return config;
        // });
        if (method === 'PUT') {
            res = await instance.put(url,
                {
                    company,
                    position,
                    website
                }
            );
        } else {
            res = await instance.get(url);
        }

        return res.data;
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Recruiter request failed');
    }
}

//Search For Candidates based on role, skills, location and experience and return resumes
export const searchForCandidates = async (data) => {
    try {
        const response = await instance.post('/client/searchForProfiles', {
            ...data
        })
        return response.data;
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Search for candidates failed');
    }
}

// /rec/saved-candidates/

// {
// 'candidate_id' :  id
// }


//save and unsave profile 

export async function savedProfile(id) {
    try {
        const url = `/client/saved-candidates/`
        const res = await instance.post(url, { 'candidate_id': id })
        return res.data
        // toast.success(res.data.message);
        // console.log(res)
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
    }
}

export async function GetsavedProfile() {
    try {
        const url = `/client/saved-candidates/`
        const res = await instance.get(url)
        return res.data
        // console.log(res)
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
    }
}

export async function DeletesavedProfile(id) {
    try {
        console.log("this is my id inside deklet : ", id)
        const url = `/client/saved-candidates/`

        const res = await instance.delete(url, { data: { 'candidate_id': id } })
        return res.data
        // console.log(res)
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
    }
}

export const ClientSidev = {
    postData: async (data) => {
        try {
            console.log('Client????');

            const response = await instance.put('/client/', data);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    GetRequests: async () => {
        const response = await instance.get('/client/requests/');
        return response.data;
    },
    GetRequestById: async (id) => {
        const response = await instance.get(`/client/requests/${id}/`);
        return response.data;
    },
    PostRequest: async (data) => {
        const response = await instance.post('/client/requests/', { description: data });

        return response.data;
    },
    UpdateRequest: async (id, description, status) => {
        const response = await instance.put(`/client/requests/${id}/`, { description, status });
        return response.data;
    },
    DeleteRequest: async (id) => {
        const response = await instance.delete(`/client/requests/${id}/`);
        return response.data;
    }
};
