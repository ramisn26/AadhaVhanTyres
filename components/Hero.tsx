import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-slate-800 text-white min-h-[60vh] md:min-h-[80vh] flex items-center -mt-20 pt-20">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1589551119422-b5b6a73c1d9b?q=80&w=1920&auto=format&fit=crop"
          alt="Close-up of a premium car wheel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="max-w-3xl text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Precision Alignment.
            <br />
            <span className="text-lime-400">Premium Tyres.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-200 max-w-2xl">
            Experience unparalleled driving safety and performance with our state-of-the-art 3D wheel alignment, balancing, and a wide selection of top-branded tyres.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#services" className="bg-lime-500 text-slate-900 font-bold py-3 px-8 rounded-full hover:bg-lime-600 transition-all duration-300 transform hover:scale-105 text-lg">
              Our Services
            </a>
            <a href="#contact" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 transform hover:scale-105 text-lg">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;