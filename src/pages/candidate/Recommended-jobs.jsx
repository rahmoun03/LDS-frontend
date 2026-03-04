import React, { useState, useEffect } from 'react';
import RecommendedJobs from '../../components/dashboard/RecommendedJobs';


export default function Recommended_jobs() {



    return (
        <div className='flex flex-col relative w-full p-6 '>
            <div className='w-full mx-auto space-y-6 pb-22  '>
                <RecommendedJobs />
            </div>
        </div>
    )
}
