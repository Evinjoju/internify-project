import React from 'react';
import { type Domain } from '../api/internifyApi';
import { ArrowRight } from 'lucide-react';

interface DomainCardProps {
    domain: Domain;
    isSelected: boolean;
    onClick: () => void;
}

const DomainCard: React.FC<DomainCardProps> = ({ domain, isSelected, onClick }) => {
    const courses = domain.courses || [];
    const maxVisibleCourses = 5;
    const visibleCourses = courses.slice(0, maxVisibleCourses);
    const extraCount = courses.length > maxVisibleCourses ? courses.length - maxVisibleCourses : 0;

    // Determine tag based on domain name or special cases
    const getTag = () => {
        if (domain._id === 'explore-all') return 'Recommended';
        if (domain.name.toLowerCase().includes('computer')) return 'Popular';
        return 'Student';
    };

    const tag = getTag();

    return (
        <div 
            onClick={onClick}
            className={`cursor-pointer p-6 rounded-[1.5rem] border transition-all duration-300 min-h-[360px] flex flex-col group ${
                isSelected 
                ? 'bg-white border-slate-300  scale-[1.01]' 
                : 'bg-white border-slate-300 text-slate-800 hover:shadow-xl hover:border-slate-200'
            }`}
        >
            <div className="flex flex-col h-full">
                {/* Top Tag */}
                <span className={`px-3 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full w-fit mb-4 ${
                    tag === 'Recommended' ? 'bg-blue-50 text-blue-600' :
                    tag === 'Popular' ? 'bg-orange-50 text-orange-600' :
                    'bg-slate-50 text-slate-400'
                }`}>
                    {tag}
                </span>

                {/* Heading */}
                <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {domain.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 mb-6 font-medium line-clamp-2 min-h-[32px]">
                    {domain.description || "Browse available internship across all domains in one place."}
                </p>

                {/* Courses/Sub-tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                    {visibleCourses.map((course) => (
                        <span key={course._id} className="px-2.5 py-0.5 text-[9px] font-bold border border-slate-100 bg-white text-slate-400 rounded-md">
                            {course.name}
                        </span>
                    ))}
                    {extraCount > 0 && (
                        <span className="px-2.5 py-0.5 text-[9px] font-bold border border-slate-100 bg-white text-slate-400 rounded-md">
                            +{extraCount}
                        </span>
                    )}
                </div>

                {/* Optional "Explore everything" link for Explore All card */}
                {domain._id === 'explore-all' && (
                    <div className="mb-4">
                        <span className="text-[9px] font-bold text-slate-400 border border-slate-100 px-2.5 py-0.5 rounded-md">
                            Explore everything
                        </span>
                    </div>
                )}

                {/* Button */}
                <div className="mt-auto">
                    <button className={`w-full py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center transition-all border ${
                        isSelected 
                        ? 'bg-white text-blue-600 border-slate-300 shadow-lg' 
                        : 'bg-white text-blue-600 border-slate-300 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600'
                    }`}>
                        <span>Continue</span>
                        <ArrowRight className="ml-1.5 w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DomainCard;
