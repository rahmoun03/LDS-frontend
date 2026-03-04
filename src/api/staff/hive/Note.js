// POST http://127.0.0.1:4444/api/staff/hive/resume-notes/{id}/

// {
//     "notes": "a"
// }


import instance from '../../axiosConfig';
import toast from 'react-hot-toast';

export const AddNote = async (id , payload) => {
    // console.log("this is the data note : " , id , payload)
    const url = `staff/hive/resume-notes/${id}/`
    try {
        const res = await instance.post(url, payload)
    } catch (error) {
        console.log('Admin : ', error)
    }
}