import React, { useState } from 'react';
import { Brain, Play, Loader2, Award, Zap, BookOpen } from 'lucide-react';

const skillCategories = [ "JavaScript", "Python", "Data Analysis", "Digital Marketing" ];

export default function SkillAssessment() {
    const [isGenerating, setIsGenerating] = useState(false);
    
    const createAssessment = (category) => {
        setIsGenerating(true);
        alert(`Starting assessment for ${category}... (This would navigate to the quiz)`);
        setTimeout(() => setIsGenerating(false), 1500);
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center"><Brain className="w-6 h-6 text-pink-600" /></div>
                <div><h1 className="text-3xl font-bold text-slate-800">Skill Assessment</h1><p className="text-slate-600">Test your skills and get AI-powered feedback</p></div>
            </div>
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-800">Start New Assessment</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map(cat => 
                        <div key={cat} className="p-6 bg-white rounded-xl border text-center space-y-4">
                            <h3 className="font-bold">{cat}</h3>
                            <button onClick={() => createAssessment(cat)} disabled={isGenerating} className="w-full px-4 py-2 bg-pink-600 text-white rounded-md font-bold hover:bg-pink-700 flex items-center justify-center">
                                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin"/> : <><Play className="w-4 h-4 mr-2"/>Start</>}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}