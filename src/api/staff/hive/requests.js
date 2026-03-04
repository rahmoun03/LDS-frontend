import instance from '../../axiosConfig';
import toast from 'react-hot-toast';


export const EditRequests = async (id, state) => {
        const url = `staff/hive/job-requests/${id}/`
        try {
                const res = await instance.put(url, { status: state })
        } catch (error) {
                console.log('Admin : ', error)
        }
}


export const UpdatesSatateRequests = async (id, state) => {
        const url = `staff/hive/job-requests/${id}/`
        try {
                const res = await instance.put(url, { read: state })
        } catch (error) {
                console.log('Admin : ', error)
        }
}

export const DeleteRequests = async (id) => {
        const url = `staff/hive/job-requests/${id}/`
        try {
                const res = await instance.delete(url)
        } catch (error) {
                console.log('Admin : ', error)
        }
}

export const DeleteAllRequests = async () => {
        const url = `staff/hive/job-requests/`
        try {
                const res = await instance.delete(url)
                return res.data
        } catch (error) {
                console.log('Admin : ', error)
        }
}


export const GetAdminRequests = async () => {
        const url = `staff/hive/job-requests/`
        try {
                const res = await instance.get(url)
                return res.data
        } catch (error) {
                console.log('Admin : ', error)
        }
}

export const GetAllClient = async () => {
        const url = `staff/hive/clients`
        try {
                const res = await instance.get(url)
                return res.data
        } catch (error) {
                console.log('Admin : ', error)
        }
}


export const GetCandidateRequests = async () => {
        const url = `staff/hive/candidate-verifications/`
        try {
                const res = await instance.get(url)
                return res.data
        } catch (error) {
                console.log('Admin : ', error)
        }
}


export const UpdateCadidateStatus = async (id, payload) => {
        const url = `/staff/hive/candidate-verifications/${id}/`
        try {
                const res = await instance.patch(url,
                        {verification_status : payload}
                )
                return res.data
        } catch (error) {
                console.log('Admin : ', error)
        }
}


export const GetAllCandidate = async () => {
        const url = `/staff/hive/candidates/`
        try {
                const res = await instance.get(url)
                return res.data
        } catch (error) {
                console.log('Admin : ', error)
        }
}


export const DeleteCandidateVerifications = async (id) => {
        const url = `staff/hive/candidate-verifications/${id}`
        try {
                const res = await instance.delete(url)
                return res.data
        } catch (error) {
                console.log('Admin : ', error)
        }
}

export const DeleteAllCandidateVerifications = async () => {
        const url = `staff/hive/candidate-verifications/`
        try {
                const res = await instance.delete(url)
                return res.data
        } catch (error) {
                console.log('Admin : ', error)
        }
}
