import React from 'react';

export const FAQSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encontre respostas para as dúvidas mais comuns.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Pergunta frequente {item}?
              </h3>
              <p className="text-gray-600">
                Resposta detalhada para a pergunta frequente, fornecendo informações 
                claras e úteis para o usuário.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

