import React from 'react';
import { Target, Lightbulb, Heart, Sparkles } from 'lucide-react';



const teamMembers = [
    { name: "Ishan Gupta", role: "Project Lead" },
    { name: "Diwakar Mishra", role: "AI Developer" },
    { name: "Pranjal Jain", role: "Full Stack Developer" },
    { name: "Kshitij Garg", role: "UI/UX Designer" },
    { name: "Rahul Kumar", role: "Backend Developer" }
];

export default function AboutUs() {
    
    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-6">
                <div className="flex justify-center">
                    <div className="w-20 h-20 flex items-center justify-center">
                        <img src="/logo.jpg"  alt=" Logo" className="w-full h-full object-contain" />
                    </div>
                </div>
                <div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-4">About NexaGen AI</h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                        Empowering students with AI-driven career guidance and personalized learning paths.
                    </p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="border-orange-200 bg-orange-50 p-8 rounded-lg space-y-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center"><Lightbulb className="w-6 h-6 text-orange-600" /></div>
                    <h3 className="text-2xl font-bold text-slate-800">The Challenge</h3>
                    <p className="text-slate-700 leading-relaxed">In today’s fast-evolving job market, students often struggle to identify the right skills and opportunities. Our solution bridges this gap by combining AI-driven insights, career guidance, and continuous learning support, preparing learners to stay ahead in their professional journey.</p>
                </div>
                <div className="border-green-200 bg-green-50 p-8 rounded-lg space-y-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center"><Heart className="w-6 h-6 text-green-600" /></div>
                    <h3 className="text-2xl font-bold text-slate-800">Our Vision</h3>
                    <p className="text-slate-700 leading-relaxed">We believe technology can democratize career guidance and make it accessible to everyone, helping students build confidence and clarity about their future. We are committed to creating a platform that truly understands and supports each learner's unique journey.</p>
                </div>
            </div>

            <div className="text-center">
                <h2 className="text-3xl font-bold text-slate-800">Meet Our Team</h2>
                <p className="text-slate-600 mt-2">The passionate innovators from Maharaja Agrasen Institute of Technology behind NexaGen AI.</p>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {teamMembers.map((member) => (
                        <div key={member.name} className="text-center space-y-3">
                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                                <span className="text-3xl font-bold text-purple-700">{member.name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800">{member.name}</h4>
                                <p className="text-sm text-purple-600 font-medium">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
