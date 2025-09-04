import React, { useState, useRef } from 'react';
import { Upload, FileText, Search, Loader2, AlertTriangle, CheckCircle, TrendingUp, Star, Target, Lightbulb } from "lucide-react";

// Mock AI analysis result for demonstration
const mockAnalysis = {
    overall_score: 88,
    strengths: ["Strong action verbs used in experience section.", "Clear, concise summary.", "Quantifiable achievements are present."],
    weaknesses: ["Skills section could be more specific.", "Lacks a projects section.", "Formatting is a bit plain."],
    suggestions: ["Add a dedicated 'Projects' section to showcase personal work.", "Include more industry-specific keywords like 'CI/CD', 'Agile', 'Microservices'.", "Use a more modern template to improve visual appeal."],
    keyword_optimization: ["CI/CD", "Agile", "Microservices", "System Design"],
    formatting_score: 75,
    content_score: 92,
    impact_score: 85
};

export default function ResumeAnalyzer() {
    const [file, setFile] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [processingStep, setProcessingStep] = useState("");
    const [analysis, setAnalysis] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const inputRef = useRef(null);

    const handleFileSelect = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === "application/pdf") {
            setFile(selectedFile);
        } else {
            alert("Please select a PDF file.");
            e.target.value = null;
        }
    };

    const analyzeResume = () => {
        if (!file) return;
        setIsProcessing(true);
        setAnalysis(null);

        // Simulate multi-step AI processing
        setProcessingStep("Uploading your resume...");
        setTimeout(() => {
            setProcessingStep("Extracting key information...");
            setTimeout(() => {
                setProcessingStep("Performing AI analysis...");
                setTimeout(() => {
                    setProcessingStep("Finalizing results...");
                    setTimeout(() => {
                        setAnalysis(mockAnalysis);
                        setIsProcessing(false);
                        setProcessingStep("");
                    }, 1500);
                }, 2000);
            }, 1500);
        }, 1000);
    };
    
    const getScoreColor = (score) => {
        if (score >= 80) return "text-green-600 bg-green-50 border-green-200";
        if (score >= 60) return "text-yellow-600 bg-yellow-50 border-yellow-200";
        return "text-red-600 bg-red-50 border-red-200";
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Search className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Resume Analyzer</h1>
                    <p className="text-slate-600">Get AI-powered insights to improve your resume</p>
                </div>
            </div>

            {!analysis && (
                 <div className="text-center p-12 border-2 border-dashed rounded-lg">
                    <Upload className="w-12 h-12 mx-auto text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold text-slate-800">Upload Your Resume</h3>
                    <p className="text-slate-600 mb-4">Drop your PDF here or click to browse</p>
                    <input type="file" ref={inputRef} onChange={handleFileSelect} className="hidden" id="resume-upload" accept=".pdf" />
                    <button onClick={() => inputRef.current.click()} className="px-4 py-2 border rounded-md font-semibold hover:bg-slate-50">
                        <FileText className="w-4 h-4 mr-2 inline-block" />
                        Choose PDF File
                    </button>
                    {file && !isProcessing && (
                         <div className="mt-4 max-w-lg mx-auto text-left p-4 bg-slate-50 rounded-md border">
                            <p className="font-semibold">{file.name}</p>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-sm text-slate-500">({(file.size / 1024).toFixed(1)} KB)</span>
                                <button onClick={analyzeResume} className="px-4 py-2 bg-blue-600 text-white rounded-md font-bold hover:bg-blue-700">Analyze</button>
                            </div>
                        </div>
                    )}
                    {isProcessing && (
                        <div className="mt-4 flex flex-col items-center gap-4">
                            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                            <p className="font-medium text-slate-700">{processingStep}</p>
                        </div>
                    )}
                </div>
            )}
            
            {analysis && (
                <div className="space-y-8">
                    {/* Analysis results would be displayed here */}
                     <div className="text-center p-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg">
                        <h2 className="text-2xl font-bold mb-2">Analysis Complete</h2>
                        <p className="text-4xl font-bold">{analysis.overall_score}/100</p>
                    </div>
                    <button onClick={() => { setFile(null); setAnalysis(null); }} className="mx-auto block px-4 py-2 border rounded-md font-semibold hover:bg-slate-50">Analyze Another Resume</button>
                </div>
            )}
        </div>
    );
}