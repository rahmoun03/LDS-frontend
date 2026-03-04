import  instance  from './axiosConfig';
import { getCookieValue } from "@/tools/getCookieValue";
import toast from 'react-hot-toast';


export async function savedProfile(id, score, req_id) {
	try {
		const url = `/client/saved-candidates/`
        console.log("------------> : ", id , score)
		const res = await instance.post(url, { 'candidate_id': id , "total_score" : score , request_id : req_id})
		return res.data
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

export async function GetsavedProfile() {
	try {
		const url = `/client/saved-candidates/`
		const res = await instance.get(url)
		return res.data
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

export async function DeletesavedProfile(id) {
	try {
		const url = `/client/saved-candidates/${id}`
		const res = await instance.delete(url)
		return res.data
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}
