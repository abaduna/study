import { useState, useEffect } from 'react';

interface Pregunta {
  id?: number;
  titulo: string;
  opciones: string[];
  respuestaCorrecta: number;
}

interface QuizProps {
  preguntas: Pregunta[];
}

export function Quiz({ preguntas }: QuizProps) {
  const [indiceActual, setIndiceActual] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const [seleccionado, setSeleccionado] = useState<number | null>(null);
  const [respondido, setRespondido] = useState(false);
  const [mostrarResultado, setMostrarResultado] = useState(false);

  // Si no hay preguntas, mostrar mensaje
  if (!preguntas || preguntas.length === 0) {
    return (
      <div className="sin-preguntas">
        <div className="sin-preguntas-content">
          <span className="emoji-grande">📚</span>
          <h2>No hay preguntas cargadas</h2>
          <p>Carga un JSON con preguntas para comenzar el quiz</p>
        </div>
      </div>
    );
  }

  const preguntaActual = preguntas[indiceActual];
  const esRespuestaCorrecta = seleccionado === preguntaActual.respuestaCorrecta;

  const manejarSeleccion = (index: number) => {
    if (!respondido) {
      setSeleccionado(index);
      setRespondido(true);
      setMostrarResultado(true);

      if (index === preguntaActual.respuestaCorrecta) {
        setPuntos(puntos + 1);
      }
    }
  };

  const irAlaSiguiente = () => {
    if (indiceActual < preguntas.length - 1) {
      setIndiceActual(indiceActual + 1);
      setSeleccionado(null);
      setRespondido(false);
      setMostrarResultado(false);
    }
  };

  const irAlaPreguntaAnterior = () => {
    if (indiceActual > 0) {
      setIndiceActual(indiceActual - 1);
      setSeleccionado(null);
      setRespondido(false);
      setMostrarResultado(false);
    }
  };

  const reiniciar = () => {
    setIndiceActual(0);
    setPuntos(0);
    setSeleccionado(null);
    setRespondido(false);
    setMostrarResultado(false);
  };

  const esUltimaPregunta = indiceActual === preguntas.length - 1;

  return (
    <div className="quiz-wrapper">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${((indiceActual + 1) / preguntas.length) * 100}%` }}
        ></div>
      </div>

      <div className="quiz-card">
        <div className="header">
          <div className="pregunta-numero">
            Pregunta {indiceActual + 1} de {preguntas.length}
          </div>
          <div className="puntos-display">
            <span className="label">Puntos</span>
            <span className="valor">{puntos}</span>
          </div>
        </div>

        <h1 className="titulo">{preguntaActual.titulo}</h1>

        <div className="opciones-container">
          {preguntaActual.opciones.map((opcion, index) => (
            <button
              key={index}
              className={`opcion ${seleccionado === index ? 'seleccionado' : ''} ${
                mostrarResultado && index === preguntaActual.respuestaCorrecta
                  ? 'correcta'
                  : ''
              } ${
                mostrarResultado && seleccionado === index && !esRespuestaCorrecta
                  ? 'incorrecta'
                  : ''
              } ${
                respondido && seleccionado !== index && index !== preguntaActual.respuestaCorrecta
                  ? 'deshabilitada'
                  : ''
              }`}
              onClick={() => manejarSeleccion(index)}
              disabled={respondido}
            >
              <span className="numero-opcion">{String.fromCharCode(65 + index)}</span>
              <span className="texto-opcion">{opcion}</span>
              {mostrarResultado && index === preguntaActual.respuestaCorrecta && (
                <span className="icono">✓</span>
              )}
              {mostrarResultado && seleccionado === index && !esRespuestaCorrecta && (
                <span className="icono">✗</span>
              )}
            </button>
          ))}
        </div>

        {mostrarResultado && (
          <div className={`feedback ${esRespuestaCorrecta ? 'correcto' : 'incorrecto'}`}>
            {esRespuestaCorrecta ? (
              <>
                <span className="emoji">🎉</span>
                <p>¡Correcto! +1 punto</p>
              </>
            ) : (
              <>
                <span className="emoji">❌</span>
                <p>Incorrecto. La respuesta es: {preguntaActual.opciones[preguntaActual.respuestaCorrecta]}</p>
              </>
            )}
          </div>
        )}

        <div className="botones-navegacion">
          <button
            className="btn-anterior"
            onClick={irAlaPreguntaAnterior}
            disabled={indiceActual === 0}
          >
            ← Anterior
          </button>

          {!esUltimaPregunta ? (
            <button className="btn-siguiente" onClick={irAlaSiguiente} disabled={!respondido}>
              Siguiente →
            </button>
          ) : (
            <button className="btn-finalizar" onClick={reiniciar}>
              Reiniciar Quiz
            </button>
          )}
        </div>

        {esUltimaPregunta && respondido && (
          <div className="resultado-final">
            <div className="score-circle">
              <div className="score-value">
                {puntos}/{preguntas.length}
              </div>
            </div>
            <p className="score-text">
              {puntos === preguntas.length
                ? '¡Perfecto! ¡Lo hiciste excelente!'
                : puntos >= preguntas.length * 0.7
                ? '¡Muy bien! ¡Buen trabajo!'
                : 'Puedes hacerlo mejor. ¡Intenta de nuevo!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}