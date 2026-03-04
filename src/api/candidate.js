import instance from './axiosConfig';
import { getCookieValue } from '@/tools/getCookieValue'

export const candidateMe = async (method = 'GET', data) => {
    let res;
    const url = '/candidate/me/';

    try {
        if (method === 'PUT') {
            res = await instance.put(url,
                data
            );
        }
        else if (method === 'GET') {
            res = await instance.get(url);
        }
        else {
            throw new Error('unsupported method');
        }
        return res.data;
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Candidate request failed');
    }
}

//Search for jobs based on the candidate's skills and preferences.
export const searchForJobs = async () => {
    try {
        const res = await instance.get('/candidate/search/');
        return res.data;
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Failed to search for jobs');
    }
}

export const VerifyCandidate = async (payload) => {
    try {
        const res = await instance.post('/candidate/verify/',
            payload
        );
        return res.data;
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Failed to search for jobs');
    }
}


