import React from 'react';

export const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">Site Fernanda</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-gray-900 transition-colors">
              Início
            </a>
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors">
              Sobre
            </a>
            <a href="#services" className="text-gray-700 hover:text-gray-900 transition-colors">
              Serviços
            </a>
            <a href="#articles" className="text-gray-700 hover:text-gray-900 transition-colors">
              Artigos
            </a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors">
              Contato
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
              Login
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Começar
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

