import instance from './axiosConfig';

/**
 * Send a contact form message
 * POST /api/contact/
 * @param {Object} data - Contact form data
 * @param {string} data.first_name - First name
 * @param {string} data.last_name - Last name
 * @param {string} data.email - Email address
 * @param {string} data.phone_number - Phone number
 * @param {string} data.message - Message content
 * @returns {Promise<Object>} Response data
 */
export const sendContactMessage = async (data) => {
    try {
        const res = await instance.post('/contact/', data);
        return res.data;
    } catch (error) {
        console.log('Error sending contact message:', error);
        throw error;
    }
}
