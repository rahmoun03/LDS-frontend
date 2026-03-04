import instance from '../../axiosConfig';
import toast from 'react-hot-toast';

export const UploadResumes = async (payload) => {
    const url = `staff/hive/resume/`
    try {
        const res = await instance.post(url, payload,
            {
                headers: {
                    "Content-Type": "multipart/form-data", 
                },
            }
        )
    } catch (error) {
        console.log('Admin : ', error)
    }
}