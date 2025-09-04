import React, { useState, useRef, useEffect } from "react";
import { 
  MessageSquare, Send, Bot, User as UserIcon, Sparkles, FileText,
  Map, Brain, BookOpen, Loader2
} from "lucide-react";
import { mockProfile } from '../data/mockData';

const quickPrompts = [
    { text: "How can I improve my resume?", icon: FileText, color: "emerald" },
    { text: "Create a career roadmap for me", icon: Map, color: "blue" },
    { text: "What skills should I learn next?", icon: Brain, color: "purple" },
    { text: "Recommend learning resources", icon: BookOpen, color: "pink" }
];

export default function AIAssistant() {
    const [messages, setMessages] = useState([
        { id: 1, type: "bot", content: "Hello! I'm your AI Career Assistant. I'm here to help with career guidance, resume tips, skill development, and more. How can I assist you today?" }
    ]);
    const [inputMessage, setInputMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async (messageText = null) => {
        const message = messageText || inputMessage.trim();
        if (!message || isLoading) return;

        const userMessage = { id: Date.now(), type: "user", content: message };
        setMessages(prev => [...prev, userMessage]);
        setInputMessage("");
        setIsLoading(true);

        // --- Mock AI Response ---
        setTimeout(() => {
            const botMessage = {
                id: Date.now() + 1,
                type: "bot",
                content: `Based on your profile as a ${mockProfile.experience_level} ${mockProfile.current_role}, here is some advice regarding your question: "${message}". We can explore specific strategies to help you achieve your goal of "${mockProfile.career_goals}".`,
            };
            setMessages(prev => [...prev, botMessage]);
            setIsLoading(false);
            inputRef.current?.focus();
        }, 2000);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="h-full flex flex-col">
            <div className="p-4 sm:p-6 border-b border-slate-200 bg-white">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">AI Career Assistant</h1>
                        <p className="text-slate-600">Get personalized career guidance</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
                <div className="space-y-6">
                    {messages.map((message) => (
                        <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {message.type === 'bot' && <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-4 h-4 text-slate-600" /></div>}
                            <div className={`max-w-[80%] rounded-lg p-3 ${message.type === 'user' ? 'bg-emerald-500 text-white' : 'bg-white border'}`}>
                                <p className="text-sm leading-relaxed">{message.content}</p>
                            </div>
                            {message.type === 'user' && <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><UserIcon className="w-4 h-4 text-slate-600" /></div>}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex gap-3 justify-start">
                             <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-4 h-4 text-slate-600" /></div>
                             <div className="max-w-[80%] rounded-lg p-3 bg-white border">
                                <div className="flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                                    <p className="text-slate-600 font-medium text-sm">AI is thinking...</p>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-slate-200 bg-white">
                 <div className="flex flex-wrap gap-2 mb-4">
                    {quickPrompts.map((prompt, index) => (
                        <button key={index} onClick={() => sendMessage(prompt.text)} disabled={isLoading} className="text-xs font-semibold border rounded-full px-3 py-1 bg-slate-50 hover:bg-slate-100 transition-colors">
                           {prompt.text}
                        </button>
                    ))}
                </div>
                <div className="flex gap-3">
                    <input ref={inputRef} value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} onKeyPress={handleKeyPress} placeholder="Ask me anything..." className="flex-1 font-medium p-2 border rounded-md w-full" disabled={isLoading} />
                    <button onClick={() => sendMessage()} disabled={!inputMessage.trim() || isLoading} className="bg-emerald-600 hover:bg-emerald-700 font-bold px-4 py-2 rounded-md text-white disabled:bg-slate-300">
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </div>
    );
}