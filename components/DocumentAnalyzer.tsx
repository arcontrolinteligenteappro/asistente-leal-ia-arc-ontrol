
import React, { useState, useCallback } from 'react';
import { analyzeDocument } from '../services/geminiService';
import type { AnalysisResult } from '../types';
import Spinner from './Spinner';
import ResultDisplay from './ResultDisplay';
import { UploadIcon } from '../constants';

const DocumentAnalyzer: React.FC = () => {
  const [documentText, setDocumentText] = useState<string>('');
  const [jurisdiction, setJurisdiction] = useState<string>('México, Nayarit');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = (e) => {
        setDocumentText(e.target?.result as string);
        setError(null);
        setAnalysisResult(null);
      };
      reader.readAsText(file);
    } else {
        setError("Por favor, sube un archivo de texto plano (.txt).");
    }
  };

  const handleAnalyze = useCallback(async () => {
    if (!documentText.trim()) {
      setError('El documento no puede estar vacío.');
      return;
    }
    if (!jurisdiction.trim()) {
        setError('La jurisdicción no puede estar vacía.');
        return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeDocument(documentText, jurisdiction);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error desconocido.');
    } finally {
      setIsLoading(false);
    }
  }, [documentText, jurisdiction]);

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="jurisdiction" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Jurisdicción
        </label>
        <input
          id="jurisdiction"
          type="text"
          value={jurisdiction}
          onChange={(e) => setJurisdiction(e.target.value)}
          className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Ej: México, Nayarit"
        />
      </div>

      <div>
        <label htmlFor="document-text" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Contenido del Documento
        </label>
        <textarea
          id="document-text"
          rows={15}
          value={documentText}
          onChange={(e) => setDocumentText(e.target.value)}
          className="w-full p-3 font-mono text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 resize-y"
          placeholder="Pega el contenido de tu documento aquí o súbelo como archivo .txt"
        />
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Puedes pegar texto de Word, PDF, etc.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <label htmlFor="file-upload" className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
            <UploadIcon className="h-5 w-5"/>
            Subir archivo .txt
            <input id="file-upload" type="file" accept=".txt" onChange={handleFileChange} className="sr-only" />
        </label>
        
        <button
          onClick={handleAnalyze}
          disabled={isLoading}
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed dark:focus:ring-offset-gray-800 transition-colors"
        >
          {isLoading ? <Spinner /> : 'Analizar Documento'}
        </button>
      </div>

      {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}
      
      {analysisResult && <ResultDisplay result={analysisResult} />}
    </div>
  );
};

export default DocumentAnalyzer;
