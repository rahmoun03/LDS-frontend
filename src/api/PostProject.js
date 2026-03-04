// POST /api/nove/

// {
//   "name": "string",
//   "description": "string",
//   "first_name": "string",
//   "last_name": "string",
//   "email": "string",
//   "phone_number": "string"
// }
import instance from './axiosConfig';

export async function PostProject(data) {
    try {
        const url = '/nove/'
        const res = await instance.post(url, data)
        return res.data
    } catch (err) {
        throw new Error(err?.response?.data?.error || err.message || 'Post request failed');
    }
}
