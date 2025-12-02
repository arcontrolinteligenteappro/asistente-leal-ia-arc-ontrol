
export interface CriticalPoint {
  tipo: "ERROR_REDACCION" | "OMISION_REQUISITO" | "FORMULACION_INCORRECTA";
  descripcion: string;
  sugerencia: string;
}

export interface AnalysisResult {
  analisisDetallado: string;
  puntosCriticos: CriticalPoint[];
  versionCorregida: string;
  resumenModificaciones: string;
}
