import React from 'react';
import { X, Clock } from 'lucide-react';
import { type Internship } from '../api/internifyApi';

interface InternshipModalProps {
    isOpen: boolean;
    onClose: () => void;
    domainName: string;
    internships: Internship[];
    loading: boolean;
}

const InternshipModal: React.FC<InternshipModalProps> = ({ isOpen, onClose, domainName, internships, loading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-md rounded-[1.5rem] shadow-2xl flex flex-col max-h-[85vh] overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between bg-white sticky top-0 z-10">
                    <div>
                        <h2 className="text-lg font-black text-slate-900 tracking-tight">{domainName}</h2>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{internships.length} Opportunities</p>
                        </div>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-1.5 hover:bg-slate-100 rounded-full transition-all group"
                    >
                        <X className="w-5 h-5 text-slate-400 group-hover:text-slate-900" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-slate-50/30">
                    {loading ? (
                        <div className="py-20 flex flex-col items-center justify-center space-y-3">
                            <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Loading</p>
                        </div>
                    ) : internships.length > 0 ? (
                        internships.map((internship) => (
                            <div key={internship._id} className="group p-4 bg-white rounded-2xl border border-slate-100 hover:border-blue-200 transition-all duration-300 hover:shadow-md cursor-pointer">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors leading-snug">
                                            {internship.title}
                                        </h3>
                                        <p className="text-slate-400 text-[11px] mt-1.5 leading-relaxed line-clamp-2">
                                            {internship.description}
                                        </p>
                                    </div>
                                    <div className="text-right flex flex-col items-end shrink-0">
                                        <div className="text-blue-600 font-black text-base">
                                            ₹{internship.pricing.toLocaleString()}
                                        </div>
                                        <div className="flex items-center text-slate-300 text-[9px] font-bold uppercase mt-1">
                                            <Clock className="w-3 h-3 mr-1 text-slate-200" />
                                            {internship.durationInDays}d
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-20 text-center">
                            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                                <X className="w-6 h-6 text-slate-200" />
                            </div>
                            <p className="text-slate-400 text-xs font-medium">No internships found for this category.</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 bg-white border-t border-slate-50">
                    <button 
                        onClick={onClose}
                        className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-blue-600 transition-all shadow-lg shadow-slate-200"
                    >
                        Dismiss
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InternshipModal;
