import  instance  from './axiosConfig';
import { getCookieValue } from '@/tools/getCookieValue'


export async function uploadResumeFile (file)  {
    console.log('upload Resume file called !!');
    
    try {
        const formDataToSend = new FormData();
        formDataToSend.append('file', file);
        // console.log('CSRF', getCookieValue("csrftoken"))
        // instance.interceptors.request.use(config => {
        //     const csrfToken = getCookieValue("csrftoken");
        //     if (csrfToken) {
        //         config.headers["X-CSRFToken"] = csrfToken;
        //     }
        //     return config;
        // });
        const response = await instance.post('/resume/upload/', formDataToSend, {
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


export async function updateResume (data)  {
    try {
        instance.interceptors.request.use(config => {
            const csrfToken = getCookieValue("csrftoken");
            if (csrfToken) {
                config.headers["X-CSRFToken"] = csrfToken;
            }
            return config;
        });
        console.log('Update Resume : ', data)
        const response = await instance.put('/resume/update/', data );
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
        throw new Error(error.response.data.error);
        }
        throw new Error('Unexpected error');
    }
};

export const getResumById = async (id) => {
    try {
            const res = await instance.get(`/resume/${id}`)
            return res.data
    }catch(error){
        console.log('Resume Error :' , error)
    }
}


export const getSkillsAndRoles = async () => {
    try {
            const res = await instance.get(`/resume/platform-elements/`)
            return res.data
    }catch(error){
        console.log('Resume Error :' , error)
    }
}

