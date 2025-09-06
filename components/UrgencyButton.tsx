
import React from 'react';
import { Icon } from './Icon';

interface UrgencyButtonProps {
    level: { id: string; icon: string; color: string; };
    isSelected: boolean;
    onClick: () => void;
}

export const UrgencyButton: React.FC<UrgencyButtonProps> = ({ level, isSelected, onClick }) => {
    const baseClasses = 'flex-1 text-center p-3 bg-gray-100 border-2 border-gray-300 rounded-md cursor-pointer transition-all duration-300';
    const hoverClasses = 'hover:bg-blue-100 hover:border-blue-500';
    const selectedClasses = 'bg-blue-100 border-blue-500 ring-2 ring-blue-500 ring-opacity-50';

    return (
        <div
            className={`${baseClasses} ${hoverClasses} ${isSelected ? selectedClasses : ''}`}
            onClick={onClick}
        >
            <Icon name={level.icon} className={`text-xl ${level.color}`} />
            <p className={`mt-1 font-semibold ${level.color}`}>{level.id}</p>
        </div>
    );
};
