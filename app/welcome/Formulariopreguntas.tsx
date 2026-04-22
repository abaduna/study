import { useState } from 'react';

interface Pregunta {
  id?: number;
  titulo: string;
  opciones: string[];
  respuestaCorrecta: number;
}

interface FormularioProps {
  onCargarPreguntas: (preguntas: Pregunta[]) => void;
}

export function FormularioPreguntas({ onCargarPreguntas }: FormularioProps) {
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');

  const handleCargar = () => {
    setError('');
    setExito('');

    if (!jsonText.trim()) {
      setError('Por favor pega el JSON de las preguntas');
      return;
    }

    try {
      const preguntas = JSON.parse(jsonText);

      if (!Array.isArray(preguntas)) {
        setError('El JSON debe ser un array de preguntas');
        return;
      }

      for (let pregunta of preguntas) {
        if (!pregunta.titulo || !pregunta.opciones || pregunta.respuestaCorrecta === undefined) {
          setError(
            'Cada pregunta debe tener: titulo, opciones (array) y respuestaCorrecta (número)'
          );
          return;
        }
        if (pregunta.opciones.length !== 3) {
          setError('Cada pregunta debe tener exactamente 3 opciones');
          return;
        }
        if (pregunta.respuestaCorrecta < 0 || pregunta.respuestaCorrecta > 2) {
          setError('respuestaCorrecta debe ser 0, 1 o 2');
          return;
        }
      }

      onCargarPreguntas(preguntas);
      setExito(`✓ ${preguntas.length} pregunta(s) cargada(s) correctamente`);
      setJsonText('');
    } catch (err) {
      setError(`Error al parsear JSON: ${err instanceof Error ? err.message : 'Error desconocido'}`);
    }
  };

  const jsonEjemplo = `[
  {
    "id": 1,
    "titulo": "¿Cuál es la capital de Francia?",
    "opciones": ["Londres", "París", "Berlín"],
    "respuestaCorrecta": 1
  }
]`;

  const insertarEjemplo = () => {
    setJsonText(jsonEjemplo);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 py-10" id="preguntas">
      
      <div className="w-full max-w-2xl">
        
        {/* Card */}
        <div className="relative bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-slate-700/40 shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-8">

          {/* glow decorativo */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/10 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full"></div>

          {/* Título */}
          <h2 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent tracking-tight">
            📋 Cargar Preguntas
          </h2>

          {/* Descripción */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-5 mb-6 backdrop-blur-md">
            <p className="text-slate-300 text-sm mb-3">
              Pega aquí tu JSON con las preguntas:
            </p>
            <code className="block bg-slate-950/60 border border-slate-700 rounded-lg px-4 py-3 text-xs text-emerald-400 font-mono overflow-x-auto">
{`[
  {
    "titulo": "pregunta",
    "opciones": ["A", "B", "C"],
    "respuestaCorrecta": 0
  }
]`}
            </code>
          </div>

          {/* Textarea */}
          <textarea
            className="w-full bg-slate-950/80 border border-slate-700 rounded-xl p-4 text-slate-100 font-mono text-sm placeholder-slate-500 
            focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30 
            transition-all duration-300 resize-vertical mb-5 min-h-[220px]
            shadow-inner shadow-black/40"
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            placeholder="Pega aquí tu JSON..."
          />

          {/* Mensajes */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl mb-4 flex items-center gap-2 animate-pulse">
              ❌ <span>{error}</span>
            </div>
          )}

          {exito && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-3 rounded-xl mb-4 flex items-center gap-2 animate-fade-in">
              ✓ <span>{exito}</span>
            </div>
          )}

          {/* Botones */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={handleCargar}
              className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 
              text-white font-bold py-3 rounded-xl transition-all duration-300 
              shadow-lg hover:shadow-cyan-500/30 hover:scale-[1.02] active:scale-95"
            >
              ✓ Cargar Preguntas
            </button>

            <button
              onClick={insertarEjemplo}
              className="bg-slate-800 border border-cyan-500/40 hover:border-cyan-400 
              text-cyan-300 hover:text-white font-bold py-3 rounded-xl 
              transition-all duration-300 hover:bg-slate-700 hover:scale-[1.02] active:scale-95"
            >
              📄 Ejemplo
            </button>
          </div>

          {/* Info */}
          <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/40 backdrop-blur-md">
            <h3 className="text-cyan-400 font-bold mb-4 flex items-center gap-2">
              ℹ️ Información
            </h3>

            <ul className="space-y-2 text-sm text-slate-300">
              <li><span className="text-cyan-400 font-mono">titulo</span> — texto de la pregunta</li>
              <li><span className="text-cyan-400 font-mono">opciones</span> — 3 opciones</li>
              <li><span className="text-cyan-400 font-mono">respuestaCorrecta</span> — 0, 1 o 2</li>
              <li><span className="text-cyan-400 font-mono">id</span> — opcional</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}