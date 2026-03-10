import React from 'react';
import { type Internship } from '../api/internifyApi';
import { Tag, ArrowUpRight, Clock } from 'lucide-react';

interface InternshipCardProps {
    internship: Internship;
}

const InternshipCard: React.FC<InternshipCardProps> = ({ internship }) => {
    return (
        <div className="group p-5 bg-white transition-all duration-300 hover:scale-[1.03] flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-blue-50 rounded-xl">
                    <Tag className="w-5 h-5 text-blue-600" />
                </div>
                <div className="p-1.5 bg-slate-50 rounded-full group-hover:bg-blue-600 transition-colors duration-300">
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white" />
                </div>
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
                {internship.title}
            </h3>
            
            <p className="text-xs text-slate-500 mb-6 font-medium line-clamp-2 leading-relaxed">
                {internship.description}
            </p>
            
            <div className="mt-auto">
                <div className="flex items-center gap-4 mb-5">
                    <div className="flex items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                        <Clock className="w-3.5 h-3.5 mr-1.5 text-blue-500" />
                        {internship.durationInDays} Days
                    </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Price</span>
                        <div className="text-lg font-black text-slate-900">
                            ₹{internship.pricing.toLocaleString()}
                        </div>
                    </div>
                    <button className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-blue-600 transition-colors shadow-sm focus:ring-2 focus:ring-blue-500/20">
                        Apply Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InternshipCard;
