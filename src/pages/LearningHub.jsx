import React, { useState } from 'react';
import { BookOpen, Search, Sparkles, Loader2, ExternalLink, Bookmark } from 'lucide-react';

const mockResources = [
    { id: 1, title: "Advanced React Patterns", provider: "Udemy", type: "course", skill_focus: ["React"], difficulty: "advanced" },
    { id: 2, title: "Python for Data Science", provider: "Coursera", type: "course", skill_focus: ["Python", "Data Analysis"], difficulty: "intermediate" },
];

export default function LearningHub() {
    const [resources, setResources] = useState(mockResources);
    const [isSearching, setIsSearching] = useState(false);

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex items-center gap-4"><div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center"><BookOpen className="w-6 h-6 text-orange-600" /></div><div><h1 className="text-3xl font-bold text-slate-800">Learning Hub</h1><p className="text-slate-600">Discover curated learning resources powered by AI</p></div></div>
            <div className="bg-white p-6 rounded-xl border">
                <div className="flex gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input placeholder="Search for courses, skills..." className="w-full p-2 pl-10 border rounded-md" />
                    </div>
                    <button disabled={isSearching} className="px-4 py-2 bg-orange-600 text-white rounded-md font-bold hover:bg-orange-700 flex items-center justify-center">
                        {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Sparkles className="w-4 h-4 mr-2"/>AI Search</>}
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map(r => (
                    <div key={r.id} className="bg-white rounded-xl border p-4 flex flex-col">
                        <h3 className="font-bold">{r.title}</h3>
                        <p className="text-sm text-slate-500">{r.provider}</p>
                        <div className="mt-auto pt-4 flex items-center gap-2">
                            <button className="p-2 border rounded-md hover:bg-slate-100"><Bookmark className="w-4 h-4" /></button>
                            <a href="#" className="flex-1 text-center px-4 py-2 bg-orange-600 text-white rounded-md font-semibold text-sm hover:bg-orange-700">View</a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
