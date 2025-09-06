
import React from 'react';
import { Icon } from './Icon';

interface ConfirmationDialogProps {
    onNewReport: () => void;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({ onNewReport }) => {
    return (
        <div className="confirmation text-center p-8 bg-blue-50 rounded-lg mt-5 border border-blue-200">
            <Icon name="fa-check-circle" className="text-5xl text-blue-600 mb-4" />
            <h2 className="text-2xl font-bold text-blue-600 mb-2">Report Submitted Successfully</h2>
            <p className="text-gray-600 mb-5">
                Thank you for helping keep Facebook safe. Your report has been received and will be reviewed by our team.
            </p>
            <button
                onClick={onNewReport}
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
            >
                Submit Another Report
            </button>
        </div>
    );
};
