import React, { useState } from 'react';
import { FileText, Download } from 'lucide-react';
import { mockResume } from '../data/mockData';

export default function ResumeBuilder() {
    const [resumeData, setResumeData] = useState(mockResume);

    const handleInputChange = (e, section, key) => {
        const { value } = e.target;
        if (section) {
            setResumeData(prev => ({ ...prev, [section]: { ...prev[section], [key]: value } }));
        } else {
            setResumeData(prev => ({ ...prev, [key]: value }));
        }
    };
    
    return (
         <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">AI Resume Builder</h1>
                    <p className="text-slate-600">Create a professional resume in minutes.</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Form Section */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6">
                     <div>
                        <h3 className="font-bold text-lg">Contact Information</h3>
                        <div className="grid grid-cols-2 gap-4 mt-2">
                            <div><label className="text-sm">Full Name</label><input className="w-full p-2 border rounded-md" value={resumeData.fullName} onChange={(e) => handleInputChange(e, null, 'fullName')} /></div>
                            <div><label className="text-sm">Email</label><input className="w-full p-2 border rounded-md" value={resumeData.email} onChange={(e) => handleInputChange(e, null, 'email')} /></div>
                            <div><label className="text-sm">Phone</label><input className="w-full p-2 border rounded-md" value={resumeData.phone} onChange={(e) => handleInputChange(e, null, 'phone')} /></div>
                            <div><label className="text-sm">LinkedIn</label><input className="w-full p-2 border rounded-md" value={resumeData.linkedin} onChange={(e) => handleInputChange(e, null, 'linkedin')} /></div>
                        </div>
                    </div>
                     <div>
                        <h3 className="font-bold text-lg">Professional Summary</h3>
                        <textarea className="w-full p-2 border rounded-md mt-2 h-24" value={resumeData.summary} onChange={(e) => handleInputChange(e, null, 'summary')}></textarea>
                    </div>
                </div>
                {/* Preview Section */}
                <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-lg font-serif">
                    <div className="text-center border-b pb-4">
                        <h1 className="text-3xl font-bold">{resumeData.fullName}</h1>
                        <p className="text-sm text-slate-600">{resumeData.email} | {resumeData.phone} | {resumeData.linkedin}</p>
                    </div>
                    <div className="mt-4">
                        <h3 className="text-xl font-bold text-blue-900 border-b-2 border-blue-900 pb-1 mb-2">Professional Summary</h3>
                        <p>{resumeData.summary}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}