

import instance from '../../axiosConfig';
import toast from 'react-hot-toast';


export const GetAllJobOffer = async () => {
    const url = `staff/hive/job-offers/`
    try {
        const res = await instance.get(url)
        return res.data
    } catch (error) {
        console.log('Admin : ', error)
    }
}



export const GetJobOfferByid = async (id) => {
    const url = `staff/hive/job-offers/${id}/`
    try {
        const res = await instance.get(url)
        return res.data
    } catch (error) {
        console.log('Admin : ', error)
    }
}

export const UpdateJobOffer = async (id, payload) => {
    const url = `staff/hive/job-offers/${id}/`
    try {
        const res = await instance.put(url, payload)
        return res.data
    } catch (error) {
        console.log('Admin : ', error)
    }
}

export const DeleteJobOfferById = async (id) => {
    const url = `staff/hive/job-offers/${id}/`
    try {
        const res = await instance.delete(url)
        return res.data
    } catch (error) {
        console.log('Admin : ', error)
    }
}

export const DeleteAllJobOffers = async () => {
    const url = `staff/hive/job-offers/`
    try {
        const res = await instance.delete(url)
        return res.data
    } catch (error) {
        console.log('Admin : ', error)
    }
}


export const PostJobOffer = async (id, payload) => {
    // console.log("this is the data note : " , id , payload)
    const url = `staff/hive/request-to-job/${id}/`
    try {
        const res = await instance.post(url, payload)
    } catch (error) {
        console.log('Admin : ', error)
    }
}

