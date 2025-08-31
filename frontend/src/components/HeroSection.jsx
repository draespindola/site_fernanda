import React from 'react';

export const HeroSection = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Bem-vinda ao
            <span className="text-blue-600 block">Site da Fernanda</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Descubra soluções inovadoras e conteúdo de qualidade. 
            Transforme suas ideias em realidade com nossa expertise e dedicação.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700">
              Começar Agora
            </button>
            <button className="px-8 py-3 border border-blue-600 text-blue-600 rounded-lg text-lg hover:bg-blue-50">
              Saiba Mais
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

