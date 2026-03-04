import { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import Select from 'react-select';
import TextareaAutosize from 'react-textarea-autosize';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SelectionLists } from '../../api/selectionData'; // Assuming this API call works
import { PostJobsOffers } from '@/api/jobs';


// Helper function to format options for react-select
const formatOptions = (items) => items.map(item => ({ label: item, value: item }));

// Modified SelectSkills to be a controlled component
const SelectSkills = ({ Selecteur = [], title, value, onChange }) => {
    const options = formatOptions(Selecteur);
    return (
        <div>
            <p>{title} <span className='text-[#FF0000]'>*</span></p>
            <Select
                isMulti
                name={title.toLowerCase()}
                options={options}
                className="basic-multi-select"
                classNamePrefix="select"
                value={value}
                onChange={onChange}
            />
        </div>
    );
};

// Modified SelectJobType to be a controlled component
const SelectJobType = ({ Selecteur = [], title, value, onChange }) => {
    const options = formatOptions(Selecteur);
    return (
        <div>
            <p>{title} <span className='text-[#FF0000]'>*</span></p>
            <Select
                className="basic-single"
                classNamePrefix="select"
                isSearchable={true}
                name={title.toLowerCase()}
                options={options}
                value={value}
                onChange={onChange}
            />
        </div>
    );
};

// Modified ExperienceInput to be a controlled component
const ExperienceInput = ({ value, onChange }) => {
    const handleIncrement = () => onChange(value + 1);
    const handleDecrement = () => onChange(value > 0 ? value - 1 : 0);

    return (
        <div className="w-full max-w-xs font-sans">
            <label className="block text-sm font-medium text-gray-500 mb-1">
                Years Experience <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="flex items-center justify-between w-full px-3 py-1.5 bg-white border border-gray-200 rounded-md">
                <span className="text-base font-bold text-gray-500">{value}</span>
                <div className="flex flex-col">
                    <button onClick={handleIncrement}><ChevronUp size={20} /></button>
                    <button onClick={handleDecrement}><ChevronDown size={20} /></button>
                </div>
            </div>
        </div>
    );
};


const CreateJobModal = ({ isOpen, onClose }) => {
    const [selections, setSelections] = useState({ roles: [], skills: [], langauges: [] });
    const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary'];

    // State to hold all form data
    const [payload, setPayload] = useState({
        title: '',
        description: '',
        location: '',
        experience_level: 1,
        type: null, // For single select (react-select)
        roles: null,  // For single select (react-select)
        skills: [], // For multi-select
        languages: [] // For multi-select
    });

    useEffect(() => {
        const getSelectionData = async () => {
            try {
                // Assuming SelectionLists returns { roles: [...], skills: [...], langauges: [...] }
                const res = await SelectionLists();
                setSelections(res);
            } catch (err) {
                console.error("Error fetching selection data:", err);
            }
        };
        getSelectionData();
    }, []);

    // Generic handler for simple text inputs
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPayload(prev => ({ ...prev, [name]: value }));
    };

    const clearPayload = () => {
        setPayload(
            payload.title = '',
            payload.description = '',
            payload.experience_level = '',
            payload.type = '',
            payload.roles = '',
            payload.location = '',
            payload.skills = '',
            payload.languages = ''
        )

    }
    // The function to create and post the payload
    const handlePublish = () => {
        // Transform the state into the required JSON structure
        const finalPayload = {
            title: payload.title,
            description: payload.description,
            experience_level: String(payload.experience_level), // Convert number to string
            type: payload.type ? payload.type.value : "", // Get value from selected object
            location: payload.location,
            roles: payload.roles ? { name: payload.roles.value } : {}, // Create the nested object
            skills: payload.skills.map(skill => ({ name: skill.value })), // Map array to the correct format
            languages: payload.languages.map(lang => ({ name: lang.value })), // Map array to the correct format
        };

        // You can now post this to your backend
        console.log("Final JSON Payload:", JSON.stringify(finalPayload, null, 2));

        try {
            PostJobsOffers(JSON.stringify(finalPayload))
            console.log('Post offer succ')
            //   finalPayload = '';
            clearPayload();
            onClose();
        } catch (error) {
            console.log('Post offers error :', error)
        }


    };


    if (!isOpen) return null;

    return (
        <div 
        style={{ background: "rgba(0, 0, 0, 0.5)" }} 
             className="absolute top-0 left-0 bg-black/40 p-22 min-h-screen w-full flex flex-col items-center jusfity-center">
            <div className="bg-white  w-full max-w-4xl flex flex-col gap-4 p-5 rounded-md">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-primary-500">Create Job</h2>
                    <button onClick={onClose}><FiX size={24} /></button>
                </div>

                <div className='flex flex-col gap-4 min-h-screen pr-2'>
                    <input
                        type="text"
                        name="title"
                        placeholder='Job Title...'
                        value={payload.title}
                        onChange={handleInputChange}
                        className='w-full py-4 px-3 text-2xl font-bold  rounded-md focus:outline-none'
                    />
                    <div>
                        <label>Job Description <span className='text-[#FF0000]'>*</span></label>
                        <TextareaAutosize
                            name="description"
                            minRows={4}
                            placeholder="Description..."
                            value={payload.description}
                            onChange={handleInputChange}
                            className='focus:outline-none w-full p-3 border border-gray-200 rounded-md resize-none'
                        />
                    </div>
                    <div>
                        <label>Location <span className='text-[#FF0000]'>*</span></label>
                        <input
                            type="text"
                            name="location"
                            placeholder='Location...'
                            value={payload.location}
                            onChange={handleInputChange}
                            className='w-full py-2 px-3 text-md border border-gray-200 rounded-md focus:outline-none'
                        />
                    </div>

                    <SelectJobType
                        Selecteur={selections.roles}
                        title={'Job Category'}
                        value={payload.roles}
                        onChange={(selectedOption) => setPayload(prev => ({ ...prev, roles: selectedOption }))}
                    />

                    <ExperienceInput
                        value={payload.experience_level}
                        onChange={(newValue) => setPayload(prev => ({ ...prev, experience_level: newValue }))}
                    />

                    <SelectSkills
                        Selecteur={selections.skills}
                        title={'Required Skills'}
                        value={payload.skills}
                        onChange={(selectedOptions) => setPayload(prev => ({ ...prev, skills: selectedOptions }))}
                    />

                    <SelectJobType
                        Selecteur={jobTypes}
                        title={'Employment Type'}
                        value={payload.type}
                        onChange={(selectedOption) => setPayload(prev => ({ ...prev, type: selectedOption }))}
                    />

                    <SelectSkills
                        Selecteur={selections.langauges}
                        title={'Languages'}
                        value={payload.languages}
                        onChange={(selectedOptions) => setPayload(prev => ({ ...prev, languages: selectedOptions }))}
                    />
                </div>

                <div className='flex justify-between pt-2'>
                    <button onClick={onClose} className='px-6 py-2 border border-gray-400 rounded-md text-gray-600'>
                        Cancel
                    </button>
                    <button onClick={handlePublish} className='px-6 py-2 bg-primary-500 rounded-md text-white'>
                        Publish
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreateJobModal;