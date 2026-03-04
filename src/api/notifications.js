import instance from './axiosConfig';


export const GetRequestNotification = async () => {
    try {
        const res = await instance.get('/notifications/')
        return res.data
    } catch (error) {
        console.log("Notification error : ", error)
    }
}

export const GetRequestNotificationById = async (id) => {
    try {
        const res = await instance.get(`/notifications/${id}`)
        return res.data
    } catch (error) {
        console.log("Notification error : ", error)
    }
}

export const   SetNotificationAsReadById = async (id) => {
    try {
        const res = await instance.post(`/notifications/read/${id}/`)
        return res.data
    } catch (error) {
        console.log("Notification error : ", error)
    }
}

export const   SetAllNotificationAsRead = async (id) => {
    try {
        const res = await instance.post(`/notifications/read/all/`)
        return res.data
    } catch (error) {
        console.log("Notification error : ", error)
    }
}

export const DeleteNotificationById = async (id) => {
    try {
        const res = await instance.delete(`/notifications/delete/${id}/`)
        return res.data
    } catch (error) {
        console.log("Notification error : ", error)
    }
}


export const DeleteAllNotification = async () => {
    try {
        const res = await instance.delete(`/notifications/clear/`)
        return res.data
    } catch (error) {
        console.log("Notification error : ", error)
    }
}
