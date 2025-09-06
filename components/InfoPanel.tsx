
import React from 'react';
import { INFO_ITEMS } from '../constants';
import type { GeminiAnalysisResult } from '../types';
import { Icon } from './Icon';

interface InfoItemProps {
    icon: string;
    title: string;
    content: string;
}

const InfoItem: React.FC<InfoItemProps> = ({ icon, title, content }) => (
    <div className="info-item pb-4 mb-4 border-b border-gray-200 last:border-b-0 last:mb-0 last:pb-0">
        <h3 className="text-blue-600 mb-2 flex items-center font-semibold">
            <Icon name={icon} className="mr-3 w-5 text-center" /> {title}
        </h3>
        <p className="text-gray-600 text-sm">{content}</p>
    </div>
);

const GeminiAnalysisDisplay: React.FC<{ analysis: GeminiAnalysisResult }> = ({ analysis }) => (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-700 mb-2 flex items-center font-bold">
            <Icon name="fa-wand-magic-sparkles" className="mr-3" /> AI Analysis Suggestion
        </h3>
        <div className="space-y-2 text-sm text-gray-800">
            <p><strong>Category:</strong> <span className="font-medium text-blue-800 bg-blue-100 px-2 py-1 rounded">{analysis.category}</span></p>
            <p><strong>Urgency:</strong> <span className="font-medium text-blue-800 bg-blue-100 px-2 py-1 rounded">{analysis.urgency}</span></p>
            <p><strong>Justification:</strong> <em>{analysis.justification}</em></p>
        </div>
        <p className="text-xs text-gray-500 mt-3">Please review and confirm the suggested category and urgency before submitting.</p>
    </div>
);


interface InfoPanelProps {
    geminiAnalysis: GeminiAnalysisResult | null;
    isAnalyzing: boolean;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ geminiAnalysis, isAnalyzing }) => {
    return (
        <div className="info-panel flex-1 bg-white rounded-lg p-6 shadow-md flex flex-col">
            <h2 className="panel-title text-xl text-blue-600 mb-5 pb-2 border-b-2 border-gray-100 flex items-center">
                <Icon name="fa-info-circle" className="mr-3" /> Reporting Information
            </h2>
            <div className="info-content flex-grow bg-gray-50 rounded-lg p-4 border border-dashed border-gray-300 overflow-y-auto">
                {isAnalyzing && (
                    <div className="flex justify-center items-center p-4 text-gray-600">
                        <Icon name="fa-spinner fa-spin" className="mr-2"/> Analyzing report details...
                    </div>
                )}
                {geminiAnalysis && <GeminiAnalysisDisplay analysis={geminiAnalysis} />}
                
                <div className={`${geminiAnalysis || isAnalyzing ? 'mt-4' : ''}`}>
                    {INFO_ITEMS.map(item => (
                        <InfoItem key={item.title} {...item} />
                    ))}
                </div>
            </div>
        </div>
    );
};
