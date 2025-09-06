
import React from 'react';
import type { ReportData } from '../types';
import { REPORT_TYPES, URGENCY_LEVELS } from '../constants';
import { ReportTypeButton } from './ReportTypeButton';
import { UrgencyButton } from './UrgencyButton';
import { Icon } from './Icon';

interface ReportPanelProps {
    reportData: ReportData;
    setReportData: React.Dispatch<React.SetStateAction<ReportData>>;
    isSubmitting: boolean;
    isAnalyzing: boolean;
    onAnalyze: () => void;
    onSubmit: () => void;
    onCancel: () => void;
}

export const ReportPanel: React.FC<ReportPanelProps> = ({
    reportData,
    setReportData,
    isSubmitting,
    isAnalyzing,
    onAnalyze,
    onSubmit,
    onCancel,
}) => {
    const handleInputChange = <K extends keyof ReportData,>(field: K, value: ReportData[K]) => {
        setReportData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="report-panel flex-1 bg-white rounded-lg p-6 shadow-md">
            <h2 className="panel-title text-xl text-blue-600 mb-5 pb-2 border-b-2 border-gray-100 flex items-center">
                <Icon name="fa-flag" className="mr-3" /> Report Content
            </h2>

            <div className="form-group mb-5">
                <label htmlFor="contentUrl" className="block mb-2 font-semibold text-gray-700">Content URL</label>
                <input
                    type="text"
                    id="contentUrl"
                    value={reportData.url}
                    onChange={(e) => handleInputChange('url', e.target.value)}
                    placeholder="Paste the URL of the content you want to report"
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
            </div>

            <div className="form-group mb-5">
                <label className="block mb-2 font-semibold text-gray-700">Type of Report</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {REPORT_TYPES.map(type => (
                        <ReportTypeButton
                            key={type.id}
                            type={type}
                            isSelected={reportData.type === type.id}
                            onClick={() => handleInputChange('type', type.id)}
                        />
                    ))}
                </div>
            </div>

            <div className="form-group mb-5">
                <label htmlFor="reportDetails" className="block mb-2 font-semibold text-gray-700">Additional Details</label>
                <textarea
                    id="reportDetails"
                    value={reportData.details}
                    onChange={(e) => handleInputChange('details', e.target.value)}
                    placeholder="Please provide any additional details about this report for AI analysis"
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition min-h-[120px] resize-y"
                />
                <button
                    onClick={onAnalyze}
                    disabled={isAnalyzing || !reportData.details}
                    className="mt-2 w-full flex items-center justify-center px-4 py-2 bg-green-500 text-white font-semibold rounded-md hover:bg-green-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isAnalyzing ? (
                         <Icon name="fa-spinner fa-spin" className="mr-2" />
                    ) : (
                         <Icon name="fa-wand-magic-sparkles" className="mr-2" />
                    )}
                    {isAnalyzing ? 'Analyzing...' : 'Analyze with AI'}
                </button>
            </div>

            <div className="form-group mb-6">
                <label className="block mb-2 font-semibold text-gray-700">Urgency Level</label>
                <div className="flex gap-3">
                    {URGENCY_LEVELS.map(level => (
                        <UrgencyButton
                            key={level.id}
                            level={level}
                            isSelected={reportData.urgency === level.id}
                            onClick={() => handleInputChange('urgency', level.id)}
                        />
                    ))}
                </div>
            </div>

            <div className="form-group flex gap-3">
                <button
                    onClick={onSubmit}
                    disabled={isSubmitting}
                    className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition disabled:bg-gray-400"
                >
                    {isSubmitting ? 'Submitting...' : 'Submit Report'}
                </button>
                <button
                    onClick={onCancel}
                    className="flex-1 px-6 py-3 bg-red-500 text-white font-semibold rounded-md hover:bg-red-600 transition"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};
