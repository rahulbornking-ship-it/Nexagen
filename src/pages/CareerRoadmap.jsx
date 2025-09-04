import React, { useState } from 'react';
import { Map, Plus, Sparkles, Loader2, CheckCircle, Target, BookOpen, TrendingUp } from 'lucide-react';

const mockRoadmap = {
    career_goal: "Senior Software Engineer",
    timeline_months: 18,
    progress_percentage: 25,
    milestones: [
        { title: "Master Advanced JavaScript", status: "completed", description: "Deepen knowledge of ES6+, async patterns, and performance." },
        { title: "Learn a Backend Framework", status: "completed", description: "Become proficient in Node.js with Express." },
        { title: "System Design Fundamentals", status: "pending", description: "Study system design principles for scalable applications." },
        { title: "Contribute to Open Source", status: "pending", description: "Make a meaningful contribution to a popular open-source project." }
    ]
};

export default function CareerRoadmap() {
    const [roadmaps, setRoadmaps] = useState([mockRoadmap]);
    const [selectedRoadmap, setSelectedRoadmap] = useState(mockRoadmap);
    const [isCreating, setIsCreating] = useState(false);
    const [newRoadmapGoal, setNewRoadmapGoal] = useState("");

    const generateRoadmap = () => {
        if (!newRoadmapGoal.trim()) return;
        setIsCreating(true);
        setTimeout(() => {
            const newRoadmap = { ...mockRoadmap, career_goal: newRoadmapGoal, progress_percentage: 0 };
            setRoadmaps(prev => [newRoadmap, ...prev]);
            setSelectedRoadmap(newRoadmap);
            setNewRoadmapGoal("");
            setIsCreating(false);
        }, 2000);
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center"><Map className="w-6 h-6 text-purple-600" /></div>
                <div><h1 className="text-3xl font-bold text-slate-800">Career Roadmap</h1><p className="text-slate-600">AI-powered step-by-step career guidance</p></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="space-y-6 lg:sticky lg:top-8">
                    <div className="bg-white p-6 rounded-xl border">
                        <h3 className="font-bold mb-2">Create New Roadmap</h3>
                        <input value={newRoadmapGoal} onChange={(e) => setNewRoadmapGoal(e.target.value)} placeholder="e.g., Senior Software Engineer" className="w-full p-2 border rounded-md" />
                        <button onClick={generateRoadmap} disabled={isCreating} className="mt-2 w-full px-4 py-2 bg-purple-600 text-white rounded-md font-bold hover:bg-purple-700 flex items-center justify-center">
                            {isCreating ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Sparkles className="w-4 h-4 mr-2" />Generate AI Roadmap</>}
                        </button>
                    </div>
                </div>
                <div className="lg:col-span-2">
                    {selectedRoadmap ? (
                        <div className="space-y-6">
                            <div className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg">
                                <h2 className="text-2xl font-bold">{selectedRoadmap.career_goal}</h2>
                                <p>{selectedRoadmap.milestones.length} milestones</p>
                            </div>
                            {selectedRoadmap.milestones.map((milestone, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className={`w-12 h-12 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${milestone.status === 'completed' ? "bg-green-100 border-green-500 text-green-600" : "bg-slate-100 border-slate-300 text-slate-500"}`}>
                                        {milestone.status === 'completed' ? <CheckCircle className="w-6 h-6"/> : <Target className="w-6 h-6"/>}
                                    </div>
                                    <div className="p-4 bg-white rounded-lg border w-full">
                                        <h4 className="font-bold">{milestone.title}</h4>
                                        <p className="text-sm text-slate-600">{milestone.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p>Create or select a roadmap to view details.</p>}
                </div>
            </div>
        </div>
    );
}