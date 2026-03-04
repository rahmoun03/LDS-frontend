import Skills from '@/components/Skills';
import instance from './axiosConfig';
import toast from 'react-hot-toast';


export const ExploreTheAi = async (req) => {
    try {
        const res = await instance.post('/resume/extract-prompt/',{
            prompt : req,
        })
        return res.data
    } catch (error) {
        toast.error(error.response.data.error)
        console.log("Explore ai error : ", error.response.data.error)
    }
}

export const GetMatchedResume = async (req) => {
    try {
        const res = await instance.post('/client/searchForProfiles',{
            role : req.role,
            skills : req.skills
        })
        return res.data
    } catch (error) {
        // toast.error(error.response.data.error)
        console.log("Notification error : ", error)
    }
}