import { Rss } from 'lucide-react';
import instance from './axiosConfig';

// Get recommended candidates per job
export async function recommendedCandidates(id) {
	try {
		const res = await instance.get(`/jobs/${id}/recommended/`);
		return res.data;
	} catch (e) {
		throw new Error(e?.response?.data?.error || e.message || 'Failed to fetch recommended candidates');
	}
}

// CRUD for jobs
export async function jobs({ method = 'GET', data, id }) {
	try {
		let res;
		const url = `/jobs/${id ?? ''}`;
		console.log('inside fetch job func url: ', url)
		if (method === 'POST') {
			res = await instance.post(url, data);
		} else if (method === 'PUT') {
			res = await instance.put(url, data);
		} else if (method === 'DELETE') {
			res = await instance.delete(url, { data });
		} else {
			res = await instance.get(url);
		}

		return res.data;
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

//recruter jobs 

export async function GetRecJobsOffers(params) {
	try {
		const url = `/jobs?platform=${params}`
		console.log("Fetching jobs from:", url);
		const res = await instance.get(url)
		console.log("Jobs API Response:", res.data);
		return res.data
	} catch (err) {
		console.error("Jobs API Error:", err);
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

export async function PutRecJobsOffers(state, jobId) {
	try {
		const url = `/jobs/${jobId}`
		const res = await instance.put(url, { status: state })
		return res.data
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

export async function PostJobsOffers(data) {
	try {
		const url = `/jobs/`
		const res = await instance.post(url, data)
		console.log(res)
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

export async function GetJobsOffers(data) {
	try {
		const url = `/candidate/search/`
		const res = await instance.get(url)
		console.log(res)
		return res.data
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

export async function GetJobsById(id) {
	try {
		const url = `/jobs/${id}`
		// console.log('this is the ulr for get the job by id : ', id)
		const res = await instance.get(url)
		// console.log(res)
		return res.data
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

// export async function GetJobsById(id) {
// 	try {
// 		const url = `/jobs/${id}`
// 		const res = await instance.get(url)
// 		// console.log(res)
// 		return res.data
// 	} catch (err) {
// 		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
// 	}
// }

// /candicat/saved-jobs save jobs  {  //psot //get //delet
// 'job_id' : '1'
// }

export async function savedJob(id) {
	try {
		const url = `/jobs/saved-jobs/`
		const res = await instance.post(url, { 'job_id': id })
		return res.data
		// console.log(res)
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}


export async function JobsMatch(id) {
	try {
		const url = `/jobs/match-candidates/`
		const res = await instance.post(url, { 'job_id': id })
		return res.data
		// console.log(res)
	} catch (err) {
		// throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

export async function GetsavedJob() {
	try {
		const url = `/jobs/saved-jobs/`
		const res = await instance.get(url)
		return res.data
		// console.log(res)
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}

export async function DeletesavedJob(id) {
	try {
		console.log("this is my id inside deklet : ", id)
		const url = `/jobs/saved-jobs/`

		const res = await instance.delete(url, { data: { "job_id": id } })
		return res.data
		// console.log(res)
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}


// export async function MtachingOffers(data) {
// 	try {
// 		const url = `/candidate/search/`
// 		const res = await instance.get(url, data)
// 		return res.data
// 		// console.log(res)
// 	} catch (err) {
// 		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
// 	}
// }

export async function MtachingOffers(data) {
	try {
		const url = `/candidate/search/`
		const res = await instance.get(url, data)
		return res.data
		// console.log(res)
	} catch (err) {
		throw new Error(err?.response?.data?.error || err.message || 'Job request failed');
	}
}
