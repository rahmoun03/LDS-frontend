import React, { useState } from 'react'
import Layout from './layout';
import { Mail, MapPin, Phone } from 'lucide-react';
import Facebook from '../../public/herosection/footer/Facebook.png';
import Linkedin from '../../public/herosection/footer/LinkedIn.png';
import Twitter from '../../public/herosection/footer/X.png';
import { Link } from 'react-router-dom';
import { sendContactMessage } from '../api/contact';


{/* <Mail /> */ }
{/* <MapPin /> */ }
{/* <Phone /> */ }
export default function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await sendContactMessage({
        first_name: form.firstName,
        last_name: form.lastName,
        email: form.email,
        phone_number: form.phone,
        message: form.message
      });
      setSuccess(true);
      setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <Layout>
      <div className='bg-[#FFF8F5]'>
        <div className='flex flex-col lg:flex-row min-h-screen items-center justify-center mx-auto max-w-7xl gap-6 lg:gap-8 px-4 sm:px-6 lg:px-8 py-8 lg:py-0'>
          <div className='flex flex-col justify-center p-4 sm:p-6 lg:p-8 w-full lg:w-auto'>
            <h1 className='text-xl sm:text-2xl font-bold text-center lg:text-left'>Get in Touch</h1>
            <p className='text-sm sm:text-lg text-gray-700 text-center lg:text-left'>Our friendly team would love to hear from you.</p>
            <div className='flex flex-row items-center bg-white gap-3 sm:gap-4 mt-4 border border-gray-300 rounded-lg p-3 sm:p-4'>
              <div className='px-2 sm:px-3 py-2 sm:py-3 flex items-center gap-2 bg-primary-500 text-white rounded-lg'>
                <Mail color='white' size={18} />
              </div>
              <p className="text-xs sm:text-sm font-bold text-primary-500">contact@laedxdigitalstudio.com</p>
            </div>
            <div className='flex flex-row items-center bg-white gap-3 sm:gap-4 mt-4 border border-gray-300 rounded-lg p-3 sm:p-4'>
              <div className='px-2 sm:px-3 py-2 sm:py-3 flex items-center gap-2 bg-primary-500 text-white rounded-lg'>
                <MapPin color='white' size={18} />
              </div>
              <p className="text-xs sm:text-sm font-bold text-primary-500">Marrakech, Morocco</p>
            </div>
            <div className='flex flex-row items-center bg-white gap-3 sm:gap-4 mt-4 border border-gray-300 rounded-lg p-3 sm:p-4'>
              <div className='px-2 sm:px-3 py-2 sm:py-3 flex items-center gap-2 bg-primary-500 text-white rounded-lg'>
                <Phone color='white' size={18} />
              </div>
              <p className="text-xs sm:text-sm font-bold text-primary-500">+212000000000</p>
            </div>
            <div className='flex flex-col justify-center mt-6 sm:mt-8'>
              <p className='text-xs sm:text-sm text-gray-600 text-center lg:text-left'>Social Media</p>
              <div className="flex justify-center lg:justify-start space-x-4 sm:space-x-6 mt-4 sm:mt-8">
                {/* <Link><img src={Facebook} className='h-6 sm:h-8' alt='Facebook' /></Link> */}
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  to='https://www.linkedin.com/in/laedxdigitalstudio'><img src={Linkedin} className='h-6 sm:h-8' alt='LinkedIn' /></Link>
                {/* <Link><img src={Twitter} className='h-6 sm:h-8' alt='Twitter' /></Link> */}
              </div>
            </div>
          </div>
          <div className='flex flex-col items-center justify-center w-full lg:w-auto'>
            <form
              className="p-4 sm:p-6 lg:p-8 w-full max-w-md flex flex-col gap-3 sm:gap-4"
              onSubmit={handleSubmit}
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-2">
                <div className="w-full sm:w-1/2 flex flex-col">
                  <label htmlFor="firstName" className="mb-1 text-xs sm:text-sm font-medium text-gray-700">First Name <span className='text-red-600'>*</span></label>
                  <input
                    type="text"
                    name="firstName"
                    id="firstName"
                    placeholder="First Name"
                    value={form.firstName}
                    onChange={handleChange}
                    className="border rounded px-3 py-2 text-sm sm:text-base bg-white"
                    required
                  />
                </div>
                <div className="w-full sm:w-1/2 flex flex-col">
                  <label htmlFor="lastName" className="mb-1 text-xs sm:text-sm font-medium text-gray-700">Last Name <span className='text-red-600'>*</span></label>
                  <input
                    type="text"
                    name="lastName"
                    id="lastName"
                    placeholder="Last Name"
                    value={form.lastName}
                    onChange={handleChange}
                    className="border rounded px-3 py-2 text-sm sm:text-base bg-white"
                    required
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <label htmlFor="email" className="mb-1 text-xs sm:text-sm font-medium text-gray-700">Email <span className='text-red-600'>*</span></label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  className="border rounded px-3 py-2 text-sm sm:text-base bg-white"
                  required
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="phone" className="mb-1 text-xs sm:text-sm font-medium text-gray-700">Phone <span className='text-red-600'>*</span></label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="border rounded px-3 py-2 text-sm sm:text-base bg-white"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="message" className="mb-1 text-xs sm:text-sm font-medium text-gray-700">Message <span className='text-red-600'>*</span></label>
                <textarea
                  name="message"
                  id="message"
                  placeholder="Your message"
                  value={form.message}
                  onChange={handleChange}
                  className="border rounded px-3 py-2 text-sm sm:text-base min-h-[80px] sm:min-h-[100px] bg-white"
                  required
                />
              </div>
              <div className='flex items-center gap-2'>
                <input className='text-white' color="white" type="checkbox" id="myCheckbox" name="myCheckbox" value="checked" />
                <p className="text-[10px] sm:text-xs text-gray-500">You agree to our friendly <span className='border-b border-gray-500'>privacy policy</span>.</p>
              </div>
              {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded text-sm">
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="bg-primary-500 text-white font-bold py-2 sm:py-3 text-sm sm:text-base rounded hover:bg-[#E84435] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  )
}
