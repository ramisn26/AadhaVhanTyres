
import React from 'react';

const brands = ['Michelin', 'Bridgestone', 'Continental', 'Yokohama', 'Apollo'];

const BrandsSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Brands We Trust</h2>
          <p className="mt-4 text-lg text-slate-400">
            Offering only the best for your vehicle.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
          {brands.map((brand) => (
            <div key={brand} className="text-center">
              <p className="text-3xl font-bold text-slate-300 tracking-wider opacity-70 hover:opacity-100 transition-opacity duration-300">
                {brand.toUpperCase()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
