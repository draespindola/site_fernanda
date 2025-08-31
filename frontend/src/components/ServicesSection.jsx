import React from 'react';

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos uma ampla gama de serviços para atender suas necessidades.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-600 rounded-lg mb-4"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Serviço {item}
              </h3>
              <p className="text-gray-600">
                Descrição detalhada do serviço oferecido com foco na qualidade e resultados.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

