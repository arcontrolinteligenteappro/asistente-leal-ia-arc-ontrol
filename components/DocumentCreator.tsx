
import React, { useState, useCallback } from 'react';
import { createDocument } from '../services/geminiService';
import Spinner from './Spinner';
import { CopyIcon, CheckCircleIcon } from '../constants';

const DocumentCreator: React.FC = () => {
  const [documentType, setDocumentType] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [jurisdiction, setJurisdiction] = useState<string>('México, Nayarit');
  const [generatedDocument, setGeneratedDocument] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleCreate = useCallback(async () => {
    if (!documentType.trim() || !description.trim() || !jurisdiction.trim()) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedDocument('');

    try {
      const result = await createDocument(documentType, description, jurisdiction);
      setGeneratedDocument(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error desconocido.');
    } finally {
      setIsLoading(false);
    }
  }, [documentType, description, jurisdiction]);

  const handleCopy = async () => {
    if (!generatedDocument) return;
    try {
      await navigator.clipboard.writeText(generatedDocument);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar al portapapeles:', err);
    }
  };

  return (
    <div className="space-y-6">
       <div>
        <label htmlFor="jurisdiction-creator" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Jurisdicción
        </label>
        <input
          id="jurisdiction-creator"
          type="text"
          value={jurisdiction}
          onChange={(e) => setJurisdiction(e.target.value)}
          className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Ej: México, Nayarit"
        />
      </div>

      <div>
        <label htmlFor="document-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Tipo de Documento
        </label>
        <input
          id="document-type"
          type="text"
          value={documentType}
          onChange={(e) => setDocumentType(e.target.value)}
          className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Ej: Contrato de arrendamiento, Demanda de divorcio, etc."
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Descripción y Puntos Clave
        </label>
        <textarea
          id="description"
          rows={8}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 resize-y"
          placeholder="Describe el propósito del documento, las partes involucradas, fechas, montos y cualquier otra cláusula o detalle importante."
        />
      </div>

      <div className="text-right">
        <button
          onClick={handleCreate}
          disabled={isLoading}
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed dark:focus:ring-offset-gray-800 transition-colors"
        >
          {isLoading ? <Spinner /> : 'Generar Documento'}
        </button>
      </div>

      {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}

      {generatedDocument && (
        <div className="mt-8 animate-fade-in">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Documento Generado</h3>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 dark:focus:ring-offset-gray-800"
              title="Copiar al portapapeles"
            >
              {isCopied ? (
                <>
                  <CheckCircleIcon className="h-4 w-4" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>
          <textarea
            readOnly
            value={generatedDocument}
            className="w-full h-96 p-3 font-mono text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}
    </div>
  );
};

export default DocumentCreator;
