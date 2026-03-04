import React, { useState, useMemo } from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getPaginationRowModel,
} from '@tanstack/react-table';
import LayoutNove from './layout';
import Img00 from './assets/img00.png';
import JobCard from './components/JobCard';
import JobDetails from './components/JobDetails';
// import { offersData } from './offersData';
import { useGetJobs } from "../../hook/useJobs";

const NoveOffers = () => {
    const [activeTab, setActiveTab] = useState('View all');
    const [selectedJob, setSelectedJob] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const categories = ['View all', 'Design', 'Product', 'Software Engineering'];
    const { jobs, isLoading, error } = useGetJobs('nove');
    console.log("jobs debug:", { jobs, isLoading, error });

    // Filter jobs based on active tab and search query
    // Map API data to UI structure and filter
    const filteredJobs = useMemo(() => {
        if (!jobs) return [];

        // First map the data structure
        const mappedJobs = jobs.map(job => ({
            ...job,
            id: job.id,
            role: job.title || 'Untitled Role',
            category: job.category || 'Software Engineering', // Default category since API doesn't return it
            location: job.location || 'Remote',
            description: job.description || '',
            // Map details for JobDetails component which expects arrays
            whoWeLookingFor: job.whoWeLookingFor || [job.description],
            whatYouWillDoing: job.whatYouWillDoing || [job.description],
            itsAPlus: job.itsAPlus || [],
            educationalRequirement: job.educationalRequirement || [],
            salary: job.salary,
            type: 'Full Time',
            datePosted: job.created_at ? new Date(job.created_at).toLocaleDateString() : 'Recently',
            experience: 'Senior', // Default
            workingHours: '40h/week',
            workingDays: 'Mon-Fri'
        }));

        let result = mappedJobs;

        // Filter by Category
        if (activeTab !== 'View all') {
            result = result.filter(job => job.category === activeTab);
        }

        // Filter by Search Query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(job =>
                job.role.toLowerCase().includes(query) ||
                (job.description && job.description.toLowerCase().includes(query)) ||
                (job.location && job.location.toLowerCase().includes(query))
            );
        }

        return result;
    }, [jobs, activeTab, searchQuery]);

    const columns = useMemo(() => [
        {
            accessorKey: 'id',
            id: 'id',
        }
    ], []);

    const table = useReactTable({
        data: filteredJobs,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
            pagination: {
                pageSize: 5,
            },
        },
    });

    if (selectedJob) {
        return (
            <LayoutNove>
                <JobDetails
                    job={selectedJob}
                    onBack={() => setSelectedJob(null)}
                />
            </LayoutNove>
        );
    }

    return (
        <LayoutNove>
            <div className="text-white font-sans">
                {/* Hero Section */}
                <div className="relative h-[50vh] min-h-[400px] w-full  overflow-hidden">
                    <img
                        src={Img00}
                        alt="We are Hiring"
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-6 md:px-20 lg:px-32">
                        <div className="max-w-4xl mx-auto w-full">
                            <span className="text-sm font-medium tracking-wider mb-2 block text-white/90">We are Hiring</span>
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                                Be part of our Mission
                            </h1>
                            <p className="text-base md:text-lg text-white/80 max-w-xl leading-relaxed">
                                We are looking for passionate people to join us on our mission
                            </p>
                        </div>
                    </div>
                </div>

                {/* Offers Section */}
                <div className="w-full max-w-5xl mx-auto px-6 md:px-10 py-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">Job offers for Novexperience</h2>

                        {/* Search Bar */}
                        <div className="max-w-md mx-auto relative">
                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    table.setPageIndex(0);
                                }}
                                className="w-full bg-[#111] border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                            />
                        </div>
                    </div>

                    {/* Filters & Sort */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                        {/* Tabs */}
                        <div className="flex flex-wrap justify-center gap-1 bg-[#111] p-1 rounded-lg border border-white/10">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => {
                                        setActiveTab(cat);
                                        table.setPageIndex(0); // Reset to first page on filter change
                                    }}
                                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === cat
                                        ? 'bg-[#222] text-white shadow-sm'
                                        : 'text-gray-400 hover:text-white'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Sort */}
                        <div className="relative group">
                            <button className="flex items-center gap-2 text-sm font-medium bg-[#111] border border-white/10 px-4 py-2 rounded-lg hover:border-white/30 transition-colors">
                                Most recent
                                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-400">
                                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Job List */}
                    <div className="space-y-4">
                        {isLoading ? (
                            <div className="text-center text-white py-20 flex justify-center items-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                            </div>
                        ) : error ? (
                            <div className="text-center text-red-500 py-10">
                                Error loading jobs. Please try again later.
                            </div>
                        ) : table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map(row => (
                                <JobCard
                                    key={row.id}
                                    job={row.original}
                                    onClick={setSelectedJob}
                                />
                            ))
                        ) : (
                            <div className="text-center text-gray-500 py-10">
                                No job offers found.
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {table.getPageCount() > 1 && (
                        <div className="flex justify-between items-center mt-12 border-t border-white/10 pt-8 text-sm text-gray-500">
                            <button
                                onClick={() => table.previousPage()}
                                disabled={!table.getCanPreviousPage()}
                                className={`flex items-center gap-2 transition-colors ${!table.getCanPreviousPage() ? 'opacity-50 cursor-not-allowed' : 'hover:text-white'}`}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                                Previous
                            </button>
                            <div className="flex gap-4">
                                {Array.from({ length: table.getPageCount() }, (_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => table.setPageIndex(i)}
                                        className={`font-medium transition-colors ${table.getState().pagination.pageIndex === i ? 'text-white' : 'text-gray-500 hover:text-white'}`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={() => table.nextPage()}
                                disabled={!table.getCanNextPage()}
                                className={`flex items-center gap-2 transition-colors ${!table.getCanNextPage() ? 'opacity-50 cursor-not-allowed' : 'hover:text-white'}`}
                            >
                                Next
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </LayoutNove>
    );
};

export default NoveOffers;
