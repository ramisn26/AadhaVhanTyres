import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <div className={`flex items-center gap-2 cursor-pointer ${className}`}>
      <div className="relative w-11 h-11 flex-shrink-0">
        <svg viewBox="0 0 100 100" className="fill-current text-inherit">
          <path d="M50,5 A45,45 0 1 1 49.9,5 Z M50,15 A35,35 0 1 0 50.1,15 Z" />
          {[...Array(12)].map((_, i) => (
            <g key={i} transform={`rotate(${i * 30}, 50, 50)`}>
              <path d="M48,5 L52,5 L55,16 L45,16 Z" />
            </g>
          ))}
          {[...Array(6)].map((_, i) => (
             <line key={i} x1="50" y1="50" x2="50" y2="18" stroke="#94a3b8" strokeWidth="4" transform={`rotate(${i * 60}, 50, 50)`} />
          ))}
           <circle cx="50" cy="50" r="8" className="fill-current text-slate-300" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-inherit">Aadha</span><span className="text-orange-500">V</span><span className="text-inherit">han </span>
          <span className="text-lime-500">TYRE</span>
        </h1>
      </div>
    </div>
  );
};

export default Logo;