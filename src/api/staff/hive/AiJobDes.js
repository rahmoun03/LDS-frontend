// /api/jobs/generate-job-description/


import instance from '../../axiosConfig';
import toast from 'react-hot-toast';


export const GenerateAiJobDescription = async (payload) => {
    const url = `/jobs/generate-job-description/`
    try {
        const res = await instance.post(url, payload)
        return res.data
    } catch (error) {
        console.log('Admin : ', error)
    }
}