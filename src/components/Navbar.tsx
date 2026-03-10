import React from 'react';

const Navbar: React.FC = () => {
    return (
        <nav className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
            <div className="flex items-center">
                <span className="text-2xl font-bold text-black">Internify<span className="text-indigo-600">.</span></span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
                <a href="#" className="text-slate-600 hover:text-black text-xs font-medium">Internships</a>
                <a href="#" className="text-slate-600 hover:text-black text-xs font-medium">About us</a>
            </div>
            <div>
                <button className="bg-indigo-600 text-white px-4 py-2 text-xs rounded-lg font-normal hover:bg-indigo-700 transition-colors">
                    Login
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
