
import React, { useState } from 'react';
import type { AnalysisResult, CriticalPoint } from '../types';
import { ErrorIcon, CheckCircleIcon } from '../constants';

interface ResultDisplayProps {
  result: AnalysisResult;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const [activeTab, setActiveTab] = useState('summary');

  const getPointIcon = (type: CriticalPoint['tipo']) => {
    switch (type) {
      case 'OMISION_REQUISITO':
        return <ErrorIcon className="h-6 w-6 text-red-500" />;
      case 'FORMULACION_INCORRECTA':
        return <ErrorIcon className="h-6 w-6 text-yellow-500" />;
      case 'ERROR_REDACCION':
        return <ErrorIcon className="h-6 w-6 text-blue-500" />;
      default:
        return null;
    }
  };
  
  const getPointTitle = (type: CriticalPoint['tipo']) => {
    switch (type) {
        case 'OMISION_REQUISITO': return 'Omisión de Requisito';
        case 'FORMULACION_INCORRECTA': return 'Formulación Incorrecta';
        case 'ERROR_REDACCION': return 'Error de Redacción';
        default: return 'Punto Crítico';
    }
  }

  const Tab = ({ id, label }: { id: string; label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
        activeTab === id
          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
          : 'text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="mt-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <CheckCircleIcon className="h-7 w-7 text-green-500" />
        Análisis Completado
      </h2>
      
      <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700 pb-2 mb-4">
        <Tab id="summary" label="Análisis Detallado" />
        <Tab id="critical" label="Puntos Críticos" />
        <Tab id="corrected" label="Versión Corregida" />
        <Tab id="changes" label="Resumen de Cambios" />
      </div>

      <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg min-h-[300px]">
        {activeTab === 'summary' && (
          <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
            <p>{result.analisisDetallado}</p>
          </div>
        )}
        {activeTab === 'critical' && (
          <div className="space-y-4">
            {result.puntosCriticos.length > 0 ? (
                result.puntosCriticos.map((point, index) => (
                <div key={index} className="border-l-4 p-4 rounded-r-lg bg-white dark:bg-gray-700 shadow-sm" style={{borderColor: point.tipo === 'OMISION_REQUISITO' ? '#ef4444' : point.tipo === 'FORMULACION_INCORRECTA' ? '#eab308' : '#3b82f6'}}>
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">{getPointIcon(point.tipo)}</div>
                        <div>
                            <h4 className="font-bold text-lg text-gray-800 dark:text-gray-100">{getPointTitle(point.tipo)}</h4>
                            <p className="mt-1 text-gray-600 dark:text-gray-300"><span className="font-semibold">Descripción:</span> {point.descripcion}</p>
                            <p className="mt-2 text-green-700 dark:text-green-400"><span className="font-semibold">Sugerencia:</span> {point.sugerencia}</p>
                        </div>
                    </div>
                </div>
                ))
            ) : (
                <p className="text-gray-500 dark:text-gray-400">No se encontraron puntos críticos en el documento.</p>
            )}
          </div>
        )}
        {activeTab === 'corrected' && (
           <textarea
             readOnly
             className="w-full h-96 p-3 font-mono text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md resize-none"
             value={result.versionCorregida}
           />
        )}
        {activeTab === 'changes' && (
          <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
            <p>{result.resumenModificaciones}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
