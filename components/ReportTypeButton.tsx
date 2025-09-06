
import React from 'react';
import { Icon } from './Icon';

interface ReportTypeButtonProps {
    type: { id: string; icon: string; description: string };
    isSelected: boolean;
    onClick: () => void;
}

export const ReportTypeButton: React.FC<ReportTypeButtonProps> = ({ type, isSelected, onClick }) => {
    const baseClasses = 'bg-gray-100 border-2 border-gray-300 rounded-lg p-4 text-center cursor-pointer transition-all duration-300';
    const hoverClasses = 'hover:bg-blue-100 hover:border-blue-500';
    const selectedClasses = 'bg-blue-100 border-blue-500 ring-2 ring-blue-500 ring-opacity-50';

    return (
        <div
            className={`${baseClasses} ${hoverClasses} ${isSelected ? selectedClasses : ''}`}
            onClick={onClick}
        >
            <Icon name={type.icon} className="text-2xl text-blue-600 mb-2" />
            <h3 className="text-md font-semibold text-gray-800 mb-1">{type.id}</h3>
            <p className="text-xs text-gray-500">{type.description}</p>
        </div>
    );
};
