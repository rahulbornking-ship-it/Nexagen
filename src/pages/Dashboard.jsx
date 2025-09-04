import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, FileText, Search, Map, Brain, MessageSquare, ArrowRight, Award, Target, X } from 'lucide-react';
import { mockUser, mockStats, mockProfile } from '../data/mockData';

const StatCard = ({ icon: Icon, label, value, color }) => {
    const colorClasses = {
        emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
        blue: "bg-blue-50 border-blue-200 text-blue-700",
        purple: "bg-purple-50 border-purple-200 text-purple-700",
        pink: "bg-pink-50 border-pink-200 text-pink-700",
    };
    const iconColor = {
        emerald: "text-emerald-600",
        blue: "text-blue-600",
        purple: "text-purple-600",
        pink: "text-pink-600",
    }
    return (
        <div className={`bg-white rounded-xl border p-5 ${colorClasses[color]}`}>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/70 rounded-xl flex items-center justify-center">
                    <Icon className={`w-6 h-6 ${iconColor[color]}`} />
                </div>
                <div>
                    <p className="text-2xl font-bold text-slate-800">{value}</p>
                    <p className="text-sm font-medium">{label}</p>
                </div>
            </div>
        </div>
    );
};

const ActionCard = ({ title, icon: Icon, color, description, link }) => {
     const colorClasses = {
        emerald: "bg-emerald-50 border-emerald-200 text-emerald-600",
        blue: "bg-blue-50 border-blue-200 text-blue-600",
        purple: "bg-purple-50 border-purple-200 text-purple-600",
        pink: "bg-pink-50 border-pink-200 text-pink-600",
    };
    return (
        <Link to={link} className="block">
            <div className={`bg-white rounded-xl border p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group ${colorClasses[color]}`}>
                <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white/70 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                           <Icon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-lg font-bold text-slate-800">{title}</h3>
                            <p className="text-sm text-slate-600">{description}</p>
                        </div>
                    </div>
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
            </div>
        </Link>
    );
};

export default function Dashboard() {
    const firstName = mockUser.full_name.split(' ')[0];
    const certCount = mockProfile.certifications.length;
    const [isReminderVisible, setIsReminderVisible] = React.useState(true);

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl lg:text-4xl font-bold text-slate-800">Welcome back, {firstName}!</h1>
                <p className="text-lg text-slate-600">Ready to accelerate your career with AI-powered guidance?</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={FileText} label="Resumes Created" value={mockStats.resumes} color="emerald" />
                <StatCard icon={Map} label="Career Roadmaps" value={mockStats.roadmaps} color="blue" />
                <StatCard icon={Brain} label="Skills Assessed" value={mockStats.completedAssessments} color="purple" />
                <StatCard icon={Award} label="Certifications" value={certCount} color="pink" />
            </div>
             <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-emerald-600" />
                    <h2 className="text-2xl font-bold text-slate-800">Quick Actions</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ActionCard title="Build Resume" description="Create a professional resume" icon={FileText} color="emerald" link="/resume-builder" />
                    <ActionCard title="Analyze Resume" description="Get AI-powered feedback" icon={Search} color="blue" link="/resume-analyzer" />
                    <ActionCard title="Career Roadmap" description="Plan your career path" icon={Map} color="purple" link="/career-roadmap" />
                    <ActionCard title="Take Assessment" description="Evaluate your skills" icon={Brain} color="pink" link="/skill-assessment" />
                </div>
            </div>
            {isReminderVisible && (
                <div className="bg-white rounded-xl border border-yellow-200 bg-yellow-50/70 p-6">
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                        <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Target className="w-6 h-6 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-slate-800 mb-1">Complete Your Profile</h3>
                            <p className="text-slate-600 mb-4">Set up your career profile to get personalized AI recommendations.</p>
                            <Link to="/profile">
                                <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold inline-flex items-center justify-center rounded-lg text-sm px-4 py-2">
                                    Complete Profile
                                </button>
                            </Link>
                        </div>
                        <button onClick={() => setIsReminderVisible(false)} className="text-slate-500 hover:text-slate-700">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}