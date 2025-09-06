
import React, { useState, useEffect } from 'react';

interface NotificationProps {
    message: string;
    type: 'success' | 'error';
}

export const Notification: React.FC<NotificationProps> = ({ message, type }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(true); // Trigger fade-in
        const timer = setTimeout(() => {
            setVisible(false); // Trigger fade-out
        }, 2700); // Start fading out before it's removed from the DOM

        return () => clearTimeout(timer);
    }, [message, type]);

    const baseClasses = 'fixed top-5 right-5 p-4 rounded-lg shadow-lg text-white z-50 transition-opacity duration-300';
    const typeClasses = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    const visibilityClasses = visible ? 'opacity-100' : 'opacity-0';

    return (
        <div className={`${baseClasses} ${typeClasses} ${visibilityClasses}`}>
            {message}
        </div>
    );
};
