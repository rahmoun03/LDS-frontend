import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            toast.success('Message sent successfully!');
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                message: ''
            });
        } catch (error) {
            toast.error('Failed to send message. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-black/30 backdrop-blur-md border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden h-full">
            {/* <h2 className="text-3xl font-bold text-white mb-6">Get in touch</h2> */}
            <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                        <label className="block text-gray-400 text-xs font-medium ml-1">First Name <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            placeholder="First name"
                            required
                            className="w-full bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors text-sm"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="block text-gray-400 text-xs font-medium ml-1">Last Name <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            placeholder="Last name"
                            required
                            className="w-full bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors text-sm"
                        />
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="block text-gray-400 text-xs font-medium ml-1">Email <span className="text-red-500">*</span></label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@gmail.com"
                        required
                        className="w-full bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors text-sm"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="block text-gray-400 text-xs font-medium ml-1">Phone number</label>
                    <div className="flex gap-2">
                        <div className="relative">
                            <select className="appearance-none h-full bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg pl-3 pr-8 text-white focus:outline-none focus:border-white/40 transition-colors text-sm cursor-pointer">
                                <option>MAR</option>
                                <option>US</option>
                            </select>
                            <div className="absolute right-2.5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                <svg width="8" height="5" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+212 (555) 000-0000"
                            className="flex-1 w-full bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors text-sm"
                        />
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="block text-gray-400 text-xs font-medium ml-1">Message <span className="text-red-500">*</span></label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Leave us a message..."
                        rows={4}
                        required
                        className="w-full bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors text-sm resize-none"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        id="privacy"
                        className="w-4 h-4 rounded bg-black/40 border-white/10 text-white focus:ring-0 focus:ring-offset-0"
                    />
                    <label htmlFor="privacy" className="text-xs text-gray-400">
                        You agree to our friendly <a href="#" className="text-white underline hover:no-underline">privacy policy</a>.
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-white text-black font-bold py-3.5 rounded-lg hover:bg-gray-200 transition-all mt-2 text-sm uppercase tracking-wide flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                        </>
                    ) : (
                        'Send message'
                    )}
                </button>
            </form>
        </div>
    );
};

export default ContactForm;
