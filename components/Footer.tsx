
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
             <div className="inline-block scale-90 -ml-2"><Logo /></div>
          </div>
          <p className="text-sm text-slate-500 text-center md:text-right">
            &copy; {new Date().getFullYear()} Aadhavhan TYRE. All Rights Reserved.
            <br />
            <span className="opacity-70">Sleek website for a premium service.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
