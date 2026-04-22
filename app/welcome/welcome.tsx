
import { useState, useEffect } from 'react';
import '../../app/app.css';
import { Navbar } from './NavBar';
import { FormularioPreguntas } from './Formulariopreguntas';
import { Quiz } from './Quiz';
interface Pregunta {
  id?: number;
  titulo: string;
  opciones: string[];
  respuestaCorrecta: number;
}

export function Welcome() {
   const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(!preguntas.length);
 
  const handleCargarPreguntas = (nuevasPreguntas: Pregunta[]) => {
    setPreguntas(nuevasPreguntas);
    setMostrarFormulario(false);
  };
 
  const handleCambiarPreguntas = () => {
    setMostrarFormulario(true);
  };
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Navbar />
 
      <main className="flex-1">
        {!preguntas.length || mostrarFormulario ? (
          <FormularioPreguntas onCargarPreguntas={handleCargarPreguntas} />
        ) : (
          <>
            <div className="max-w-2xl mx-auto px-4 py-6 flex justify-between items-center">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                📝 Mi Quiz
              </h1>
              <button
                onClick={handleCambiarPreguntas}
                className="bg-slate-700/50 hover:bg-slate-700 border-2 border-cyan-500/50 hover:border-cyan-500 text-cyan-300 hover:text-cyan-200 font-bold py-2 px-4 rounded-lg transition-all duration-200 text-sm"
              >
                Cambiar Preguntas
              </button>
            </div>
            <Quiz preguntas={preguntas} />
          </>
        )}
      </main>
    </div>
  );
}

