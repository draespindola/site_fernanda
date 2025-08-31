import React from 'react';

export const ArticlesSection = () => {
  return (
    <section id="articles" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Artigos Recentes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Confira nossos artigos mais recentes e mantenha-se atualizado.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <article key={item} className="bg-gray-50 rounded-lg overflow-hidden">
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Título do Artigo {item}
                </h3>
                <p className="text-gray-600 mb-4">
                  Resumo do artigo com informações relevantes e interessantes para o leitor.
                </p>
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                  Ler mais →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

