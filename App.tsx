
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ReportPanel } from './components/ReportPanel';
import { InfoPanel } from './components/InfoPanel';
import { ConfirmationDialog } from './components/ConfirmationDialog';
import { Notification } from './components/Notification';
import { analyzeReportDetails } from './services/geminiService';
import type { ReportData, NotificationState, GeminiAnalysisResult } from './types';
import { ReportType, UrgencyLevel } from './types';

const App: React.FC = () => {
    const initialReportData: ReportData = {
        url: '',
        type: null,
        details: '',
        urgency: null,
    };

    const [reportData, setReportData] = useState<ReportData>(initialReportData);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [notification, setNotification] = useState<NotificationState | null>(null);
    const [geminiAnalysis, setGeminiAnalysis] = useState<GeminiAnalysisResult | null>(null);

    const showTempNotification = (message: string, type: 'success' | 'error') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleAnalyze = async () => {
        if (!reportData.details) {
            showTempNotification('Please provide additional details to analyze.', 'error');
            return;
        }
        setIsAnalyzing(true);
        setGeminiAnalysis(null);
        try {
            const result = await analyzeReportDetails(reportData.details);
            setGeminiAnalysis(result);

            // Auto-select based on AI suggestion
            const suggestedType = Object.values(ReportType).find(rt => rt.toLowerCase() === result.category.toLowerCase());
            const suggestedUrgency = Object.values(UrgencyLevel).find(ul => ul.toLowerCase() === result.urgency.toLowerCase());
            
            setReportData(prev => ({
                ...prev,
                type: suggestedType || prev.type,
                urgency: suggestedUrgency || prev.urgency,
            }));
            showTempNotification('AI analysis complete. Review the suggestions.', 'success');
        } catch (error) {
            console.error("AI Analysis Error:", error);
            showTempNotification('Failed to analyze the report. Please try again.', 'error');
        } finally {
            setIsAnalyzing(false);
        }
    };
    
    const handleSubmit = () => {
        if (!reportData.url) return showTempNotification('Please enter a content URL', 'error');
        if (!reportData.type) return showTempNotification('Please select a report type', 'error');
        if (!reportData.urgency) return showTempNotification('Please select an urgency level', 'error');
        
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setShowConfirmation(true);
        }, 1500);
    };

    const handleCancel = () => {
        setReportData(initialReportData);
        setGeminiAnalysis(null);
        showTempNotification('Report form has been cleared', 'success');
    };

    const handleNewReport = () => {
        setShowConfirmation(false);
        setReportData(initialReportData);
        setGeminiAnalysis(null);
    };

    return (
        <div className="container max-w-6xl mx-auto p-5 font-sans">
            <Header />
            <main className="main-content flex flex-col lg:flex-row gap-5">
                <div className={`report-panel-wrapper flex-1 transition-opacity duration-300 ${showConfirmation ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                    <ReportPanel
                        reportData={reportData}
                        setReportData={setReportData}
                        isSubmitting={isSubmitting}
                        isAnalyzing={isAnalyzing}
                        onAnalyze={handleAnalyze}
                        onSubmit={handleSubmit}
                        onCancel={handleCancel}
                    />
                </div>
                <InfoPanel geminiAnalysis={geminiAnalysis} isAnalyzing={isAnalyzing} />
            </main>
            {showConfirmation && <ConfirmationDialog onNewReport={handleNewReport} />}
            {notification && <Notification message={notification.message} type={notification.type} />}
            <footer className="text-center mt-10 text-gray-500 text-sm">
                <p>Facebook Report Tool &copy; 2024 | This is a demonstration tool only</p>
                <p>Note: This is a frontend simulation. Actual reporting would require Facebook integration.</p>
            </footer>
        </div>
    );
};

export default App;
