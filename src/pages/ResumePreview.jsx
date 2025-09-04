import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Loader2, Printer } from 'lucide-react';
import ResumeDisplay from '../components/resume_templates/ResumeDisplay';
import { mockResume } from '../data/mockData'; // Using mock data

export default function ResumePreview() {
    const [resumeData, setResumeData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app, you would fetch this based on a URL param.
        // Here, we simulate it with mock data.
        setTimeout(() => {
            setResumeData({ ...mockResume, personal_info: { full_name: mockResume.fullName, email: mockResume.email, phone: mockResume.phone, location: "San Francisco, CA" } });
            setLoading(false);
        }, 500);
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
            </div>
        );
    }

    if (!resumeData) {
        return <div className="text-center p-8">Resume not found.</div>;
    }

    return (
        <div className="bg-slate-200 p-8 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-end mb-4">
                    <button onClick={() => window.print()} className="px-4 py-2 bg-emerald-600 text-white rounded-md font-bold hover:bg-emerald-700 flex items-center gap-2">
                        <Printer className="w-4 h-4" />
                        Save as PDF / Print
                    </button>
                </div>
                <div className="aspect-[8.5/11] w-full bg-white">
                    <ResumeDisplay resumeData={resumeData} template="professional" />
                </div>
            </div>
        </div>
    );
}