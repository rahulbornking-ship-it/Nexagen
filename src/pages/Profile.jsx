import React, { useState, useRef } from 'react';
import { User, Camera, Trash2, Loader2, Plus, X, Save } from 'lucide-react';
import { mockProfile } from '../data/mockData';

const Badge = ({ label, color, onRemove }) => {
    const colorClasses = {
        emerald: 'bg-emerald-50 text-emerald-700',
        blue: 'bg-blue-50 text-blue-700',
    };
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${colorClasses[color]}`}>
            {label}
            <button onClick={onRemove} className="ml-2" aria-label={`Remove ${label}`}>
                <X className="w-3 h-3" />
            </button>
        </span>
    );
};

export default function Profile() {
    const [formData, setFormData] = useState(mockProfile);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [newSkill, setNewSkill] = useState("");
    const [newCert, setNewCert] = useState("");
    const fileInputRef = useRef(null);

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };
    
    const handleEducationChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({...prev, education: {...prev.education, [id]: value } }));
    };

    const addTag = (type, value, setValue) => {
        if (value.trim() && !formData[type].includes(value.trim())) {
            setFormData(prev => ({ ...prev, [type]: [...prev[type], value.trim()] }));
            setValue("");
        }
    };
    
    const removeTag = (type, tagToRemove) => {
        setFormData(prev => ({ ...prev, [type]: prev[type].filter(tag => tag !== tagToRemove) }));
    };

    const handlePictureUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        setTimeout(() => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({...prev, profile_picture_url: reader.result }));
                setUploading(false);
            };
            reader.readAsDataURL(file);
        }, 1000);
    };

    const handleSave = () => {
        setSaving(true);
        setTimeout(() => {
            console.log("Saving data:", formData);
            alert("Profile saved successfully!");
            setSaving(false);
        }, 1500);
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Career Profile</h1>
                    <p className="text-slate-600">This information helps our AI provide personalized recommendations.</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200">
                        <div className="p-4 border-b"><h3 className="font-bold text-slate-800">Profile Picture</h3></div>
                        <div className="p-6 flex flex-col items-center gap-4">
                            <div className="w-32 h-32 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                                {formData.profile_picture_url ? <img src={formData.profile_picture_url} alt="Profile" className="w-full h-full object-cover" /> : <User className="w-16 h-16 text-slate-400" />}
                            </div>
                            <input type="file" ref={fileInputRef} onChange={handlePictureUpload} accept="image/*" className="hidden" />
                            <div className="flex gap-2 w-full">
                                <button onClick={() => fileInputRef.current.click()} disabled={uploading} className="flex-1 inline-flex items-center justify-center rounded-lg font-semibold transition-colors duration-200 text-sm px-4 py-2 border border-slate-300 hover:bg-slate-100">
                                    {uploading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin"/>Uploading...</> : <><Camera className="w-4 h-4 mr-2"/> Change</>}
                                </button>
                                {formData.profile_picture_url && (
                                    <button onClick={() => setFormData(p => ({...p, profile_picture_url: ''}))} className="text-red-600 hover:bg-red-50 p-2 rounded-lg border border-slate-300" aria-label="Remove picture">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl border border-slate-200">
                        <div className="p-4 border-b"><h3 className="font-bold text-slate-800">Basic Information</h3></div>
                        <div className="p-6 space-y-6">
                            <div><label htmlFor="current_role" className="text-sm font-medium text-slate-700 block mb-2">Current Role</label><input id="current_role" value={formData.current_role} onChange={handleInputChange} className="w-full p-2 border rounded-md" /></div>
                            <div><label htmlFor="industry" className="text-sm font-medium text-slate-700 block mb-2">Target Industry</label><input id="industry" value={formData.industry} onChange={handleInputChange} className="w-full p-2 border rounded-md" /></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-end pt-6">
                <button onClick={handleSave} disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center justify-center rounded-lg text-base px-6 py-3">
                    {saving ? <><Loader2 className="w-5 h-5 mr-2 animate-spin"/>Saving...</> : <><Save className="w-5 h-5 mr-2" />Save Profile</>}
                </button>
            </div>
        </div>
    );
}