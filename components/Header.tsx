
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Asistente Legal <span className="text-blue-600 dark:text-blue-400">IA</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Análisis, corrección y generación de documentos legales.
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
