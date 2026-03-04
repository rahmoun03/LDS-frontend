import instance  from "./axiosConfig";

export async function SelectionLists() {
    try {
        const res = await instance.get('/resume/platform-elements/')
        return res.data;
    } catch (err) {
        throw new Error(err);
    }
}

