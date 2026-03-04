import toast from 'react-hot-toast';
import instance from './axiosConfig';

export const applieToOffers = async (id) => {
    try {
        const res = await instance.post(`/applications/${id}/`)
        toast.success(res.data.message)
        // console.log('this is the respons : -> ' , res);
        return res
    } catch (response) {
        console.log('this is the respons : -> ' , response.response.data.message);

        toast.error(response.response.data.message)
    }
}



export const GetApplayedOffers = async () => {
    try {
        const res = await instance.get(`/applications/`)
        // toast.success(res.data.message)
        // console.log('this is the respons : -> ' , res);
        return res.data
    } catch (response) {
        console.log('this is the respons : -> ' , response.response.data.message);
        // toast.error(response.response.data.message)
    }
}



export const GetSuggOffers = async () => {
    try {
        const res = await instance.get(`/recruiter/suggested-candidate`)
        // toast.success(res.data.message)
        // console.log('this is the respons : -> ' , res);
        return res.data
    } catch (response) {
        console.log('this is the respons : -> ' , response.response.data.message);
        // toast.error(response.response.data.message)
    }
}
