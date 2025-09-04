import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, User, FileText, Search, Map, Brain, BookOpen, MessageSquare, Info } from 'lucide-react';

const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/profile', icon: User, label: 'Profile' },
    { to: '/resume-builder', icon: FileText, label: 'Resume Builder' },
    { to: '/resume-analyzer', icon: Search, label: 'Resume Analyzer' },
    { to: '/career-roadmap', icon: Map, label: 'Career Roadmap' },
    { to: '/skill-assessment', icon: Brain, label: 'Skill Assessment' },
    { to: '/learning-hub', icon: BookOpen, label: 'Learning Hub' },
    { to: '/ai-assistant', icon: MessageSquare, label: 'AI Assistant' },
    { to: '/about-us', icon: Info, label: 'About Us' }
];

const NavItem = ({ to, icon: Icon, label }) => {
    const activeClass = 'bg-emerald-50 text-emerald-700 font-semibold';
    const inactiveClass = 'text-slate-600 hover:bg-slate-100 hover:text-slate-900';
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${isActive ? activeClass : inactiveClass}`
            }
        >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
        </NavLink>
    );
};

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white shadow-lg flex-shrink-0">
            <div className="p-4 flex items-center gap-3 border-b">
                <div className="w-10 h-10 flex items-center justify-center">
                    <img src="/logo.jpg" alt="NexaGen AI Logo" className="w-full h-full object-contain" />
                </div>
                <h1 className="text-xl font-bold text-slate-800">NexaGen AI</h1>
            </div>
            <nav className="mt-4 p-2 space-y-1">
                {navItems.map(item => <NavItem key={item.to} {...item} />)}
            </nav>
        </aside>
    );
}