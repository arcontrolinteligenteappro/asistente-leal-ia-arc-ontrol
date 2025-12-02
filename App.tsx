
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import DocumentAnalyzer from './components/DocumentAnalyzer';
import DocumentCreator from './components/DocumentCreator';
import { AnalysisIcon, CreateIcon } from './constants';

type View = 'analyze' | 'create';

// FIX: Moved TabButton outside of the App component. Defining components inside other components is an anti-pattern in React and was causing a TypeScript error.
const TabButton = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-t-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 dark:focus-visible:ring-offset-gray-800 ${
      active
        ? 'bg-white dark:bg-gray-800 border-b-2 border-blue-600 text-blue-600 dark:text-blue-400'
        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
    }`}
  >
    {children}
  </button>
);

const App: React.FC = () => {
  const [view, setView] = useState<View>('analyze');

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
            <TabButton active={view === 'analyze'} onClick={() => setView('analyze')}>
              <AnalysisIcon className="h-5 w-5" />
              Analizar Documento
            </TabButton>
            <TabButton active={view === 'create'} onClick={() => setView('create')}>
              <CreateIcon className="h-5 w-5" />
              Crear Documento
            </TabButton>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 sm:p-6 md:p-8">
            {view === 'analyze' && <DocumentAnalyzer />}
            {view === 'create' && <DocumentCreator />}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
