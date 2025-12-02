
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this environment, we assume the key is present.
  console.warn("API_KEY environment variable not set.");
}

const getAI = () => new GoogleGenAI({ apiKey: API_KEY });

export const analyzeDocument = async (documentText: string, jurisdiction: string) => {
  const ai = getAI();
  const model = "gemini-3-pro-preview"; // Using a powerful model for complex legal text

  const prompt = `
    Eres un asistente legal altamente especializado en la legislación de ${jurisdiction}. Tu función principal es revisar el siguiente documento legal y proporcionar un análisis exhaustivo.

    **Instrucciones:**
    1.  **Análisis de Errores:** Identifica y lista todos los errores de redacción, gramaticales, de formato o de estilo.
    2.  **Requisitos Legales Faltantes:** Detecta cualquier omisión de requisitos procesales, formales o sustanciales exigidos por la legislación de ${jurisdiction}. Sé específico sobre qué falta y por qué es necesario.
    3.  **Formulaciones Incorrectas:** Señala cualquier fraseo o formulación que sea ambiguo, incorrecto o que pueda ser perjudicial para la parte que presenta el documento.

    **Formato de Salida Obligatorio:**
    Devuelve tu análisis en un único bloque de código JSON, sin ningún texto o formato adicional fuera del JSON. La estructura DEBE ser la siguiente:
    {
      "analisisDetallado": "Un resumen en texto de los hallazgos principales, explicando los errores y omisiones en un lenguaje claro.",
      "puntosCriticos": [
        {
          "tipo": "ERROR_REDACCION" | "OMISION_REQUISITO" | "FORMULACION_INCORRECTA",
          "descripcion": "Descripción detallada del problema.",
          "sugerencia": "Cómo corregir el problema."
        }
      ],
      "versionCorregida": "El texto completo del documento con todas las correcciones y mejoras aplicadas.",
      "resumenModificaciones": "Una lista concisa en formato de viñetas de los cambios realizados entre la versión original y la corregida."
    }

    **Documento a Analizar:**
    ---
    ${documentText}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text?.trim();
    if (!text) {
        throw new Error("La respuesta de la API está vacía.");
    }
    
    // The API might still wrap the JSON in ```json ... ```, so we clean it.
    const jsonStr = text.replace(/^```json\s*/, '').replace(/```$/, '');

    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Error al analizar el documento:", error);
    throw new Error("No se pudo obtener un análisis del documento. Por favor, intente nuevamente.");
  }
};


export const createDocument = async (documentType: string, description: string, jurisdiction: string) => {
    const ai = getAI();
    const model = "gemini-3-pro-preview";

    const prompt = `
        Eres un asistente legal altamente especializado en la legislación de ${jurisdiction}. Tu tarea es redactar un documento legal basado en la siguiente descripción.

        **Instrucciones:**
        1.  **Tipo de Documento:** Redacta un(a) ${documentType}.
        2.  **Contexto:** Utiliza la siguiente descripción para entender el propósito y los detalles del documento: "${description}".
        3.  **Estructura y Formalidad:** Asegúrate de que el documento cumpla con toda la estructura, formalidades y requisitos legales aplicables en ${jurisdiction}.
        4.  **Claridad y Precisión:** Usa un lenguaje legal claro, preciso y sin ambigüedades.
        5.  **Marcadores de Posición:** Utiliza marcadores de posición claros como [NOMBRE_COMPLETO], [DOMICILIO], [FECHA], etc., para los datos que deben ser llenados.

        **Formato de Salida:**
        Devuelve el documento generado como una única cadena de texto. No incluyas explicaciones, introducciones o conclusiones fuera del propio documento legal.

        **Documento a Crear:**
        ---
        Tipo de Documento: ${documentType}
        Descripción: ${description}
        ---
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
        });
        
        const text = response.text;
        if (!text) {
            throw new Error("La respuesta de la API está vacía.");
        }
        return text;
    } catch (error) {
        console.error("Error al crear el documento:", error);
        throw new Error("No se pudo generar el documento. Por favor, intente nuevamente.");
    }
};
