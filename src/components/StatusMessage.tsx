import React from 'react';
import { Loader2, AlertCircle, Inbox } from 'lucide-react';

interface StatusMessageProps {
    type: 'loading' | 'error' | 'empty';
    message?: string;
}

const StatusMessage: React.FC<StatusMessageProps> = ({ type, message }) => {
    const configs = {
        loading: {
            icon: <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />,
            title: 'Loading content...',
            desc: message || 'Please wait while we fetch the latest data for you.'
        },
        error: {
            icon: <AlertCircle className="w-10 h-10 text-red-500" />,
            title: 'Oops! Something went wrong',
            desc: message || 'Failed to load data. Please check your connection and try again.'
        },
        empty: {
            icon: <Inbox className="w-10 h-10 text-slate-400" />,
            title: 'No internships found',
            desc: message || 'Try selecting another domain or check back later.'
        }
    };

    const config = configs[type];

    return (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
            <div className="mb-4">{config.icon}</div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">{config.title}</h3>
            <p className="text-slate-500 max-w-sm">{config.desc}</p>
        </div>
    );
};

export default StatusMessage;
