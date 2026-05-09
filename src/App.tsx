import React, { useState } from 'react';
import { block1 } from './data/block1';
import { block2 } from './data/block2';
import { block3 } from './data/block3';
import { cn } from './lib/utils';
import { BookOpen, HelpCircle, FileText, CheckCircle2, ChevronRight, BarChart3, AlertCircle } from 'lucide-react';

type Tab = 'case' | 'quiz' | 'results';

export default function App() {
  const blocks = [block1, block2, block3];
  const [activeBlockId, setActiveBlockId] = useState<string>(block1.id);
  const [activeTab, setActiveTab] = useState<Tab>('case');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const block = blocks.find(b => b.id === activeBlockId) || block1;

  const handleSelectBlock = (id: string) => {
    setActiveBlockId(id);
    setActiveTab('case');
    setAnswers({});
    setShowResults(false);
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (showResults) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  const calculateScore = () => {
    let correct = 0;
    block.questions.forEach(q => {
      if (answers[q.id] === q.correctOptionId) {
        correct++;
      }
    });
    return correct;
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < block.questions.length) {
      if (!window.confirm('Aún tienes preguntas sin responder. ¿Deseas enviar tus respuestas de todos modos?')) {
        return;
      }
    }
    setShowResults(true);
    setActiveTab('results');
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
      {/* Header */}
      <header className="bg-[#A41034] text-white py-6 px-8 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Harvard HBS & MIT Sloan</h1>
            <p className="text-sm text-red-100 opacity-90 mt-1">Programa Avanzado de Preparación PC1</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <select
              value={activeBlockId}
              onChange={(e) => handleSelectBlock(e.target.value)}
              className="bg-white/10 text-white border border-white/20 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {blocks.map(b => (
                <option key={b.id} value={b.id} className="text-neutral-900">{b.title}</option>
              ))}
            </select>
            <div className="flex bg-black/20 rounded-lg p-1">
              <button 
                onClick={() => setActiveTab('case')}
              className={cn("px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2", activeTab === 'case' ? "bg-white text-[#A41034]" : "text-white hover:bg-black/10")}
            >
              <BookOpen className="w-4 h-4" /> Caso de Estudio
            </button>
            <button 
              onClick={() => setActiveTab('quiz')}
              className={cn("px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2", activeTab === 'quiz' ? "bg-white text-[#A41034]" : "text-white hover:bg-black/10")}
            >
              <HelpCircle className="w-4 h-4" /> Evaluación Técnica
            </button>
            {showResults && (
              <button 
                onClick={() => setActiveTab('results')}
                className={cn("px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2", activeTab === 'results' ? "bg-white text-[#A41034]" : "text-white hover:bg-black/10")}
              >
                <BarChart3 className="w-4 h-4" /> Resultados y Rationale
              </button>
            )}
          </div>
        </div>
      </div>
    </header>

      <main className="max-w-6xl mx-auto py-8 px-6">
        {/* CASE STUDY TAB */}
        {activeTab === 'case' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
              <h2 className="text-3xl font-bold tracking-tight mb-2 text-neutral-800">{block.caseStudy.title}</h2>
              <p className="text-neutral-500 font-medium mb-8 pb-4 border-b">Documento Confidencial de Estrategia - Nivel Dificultad: Alta</p>

              <div className="prose prose-neutral max-w-none space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#8B0000] flex items-center gap-2 mb-3">
                    <FileText className="w-5 h-5" /> 1. Contexto Extenso
                  </h3>
                  <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">{block.caseStudy.context}</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-[#8B0000] flex items-center gap-2 mb-3">
                    <FileText className="w-5 h-5" /> 2. El Ecosistema
                  </h3>
                  <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">{block.caseStudy.ecosystem}</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#8B0000] flex items-center gap-2 mb-3">
                    <FileText className="w-5 h-5" /> 3. Arquitectura Organizacional
                  </h3>
                  <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">{block.caseStudy.architecture}</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#8B0000] flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5" /> 4. El Punto de Inflexión
                  </h3>
                  <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap bg-red-50 p-6 rounded-xl border border-red-100">{block.caseStudy.tippingPoint}</p>
                </div>
              </div>

              <div className="mt-12 space-y-8">
                <h3 className="text-xl font-semibold text-[#8B0000] flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" /> 5. Anexos de Datos
                </h3>
                {block.caseStudy.annexes.map((annex, i) => (
                  <div key={i} className="bg-neutral-50 rounded-xl overflow-hidden border border-neutral-200">
                    <div className="bg-neutral-800 text-white p-4 font-medium text-sm">{annex.title}</div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-neutral-100 text-neutral-600 font-semibold border-b border-neutral-200">
                          <tr>
                            {annex.headers.map((h, i) => <th key={i} className="px-6 py-3">{h}</th>)}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 bg-white">
                          {annex.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-neutral-50 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cn("px-6 py-4", cIdx === 0 ? "font-medium text-neutral-900" : "text-neutral-600")}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end">
              <button 
                onClick={() => setActiveTab('quiz')}
                className="bg-[#A41034] hover:bg-[#8B0000] text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-md flex items-center gap-2"
              >
                Ir a la Evaluación Técnica <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* QUIZ TAB */}
        {activeTab === 'quiz' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
              <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-neutral-800">Evaluación Técnica Integral</h2>
                <p className="text-neutral-500 mt-2">20 Preguntas (10 Análisis de Diseño y Estrategia, 10 Cuantitativas). Nivel: MIT Sloan High-Quality.</p>
              </div>

              <div className="space-y-12">
                {block.questions.map((q, index) => (
                  <div key={q.id} className="relative">
                    <span className={cn("inline-block mb-3 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full", q.type === 'strategy' ? "bg-blue-100 text-blue-800" : "bg-emerald-100 text-emerald-800")}>
                      {q.type === 'strategy' ? 'Análisis Estratégico' : 'Resolución Cuantitativa'}
                    </span>
                    <h4 className="text-lg font-medium text-neutral-900 mb-4 leading-relaxed">
                      <span className="text-neutral-400 mr-2">{index + 1}.</span> {q.text}
                    </h4>
                    <div className="space-y-3 pl-6">
                      {q.options.map((opt) => {
                        const isSelected = answers[q.id] === opt.id;
                        return (
                          <div 
                            key={opt.id}
                            onClick={() => handleSelectOption(q.id, opt.id)}
                            className={cn(
                              "p-4 rounded-xl border-2 transition-all cursor-pointer",
                              isSelected ? "border-[#A41034] bg-red-50 text-[#8B0000]" : "border-neutral-200 hover:border-neutral-300 bg-white text-neutral-700",
                              showResults && "opacity-60 cursor-not-allowed"
                            )}
                          >
                            <div className="flex items-start gap-3">
                              <div className={cn("mt-1 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center", isSelected ? "border-[#A41034]" : "border-neutral-300")}>
                                {isSelected && <div className="w-2.5 h-2.5 bg-[#A41034] rounded-full" />}
                              </div>
                              <span className="text-sm leading-relaxed">{opt.text}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {!showResults && (
                <div className="mt-12 pt-8 border-t border-neutral-100">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-neutral-500 font-medium">
                      Respondidas: {Object.keys(answers).length} / {block.questions.length}
                    </p>
                    <button 
                      onClick={handleSubmit}
                      className="w-full sm:w-auto bg-neutral-900 hover:bg-black text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-md"
                    >
                      Enviar Respuestas y Ver Rationale
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* RESULTS TAB */}
        {activeTab === 'results' && showResults && (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-[#A41034]"></div>
              
              <div className="text-center mb-10 pb-10 border-b border-neutral-100">
                <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-2">Reporte de Desempeño</h2>
                <div className="inline-flex items-center justify-center gap-3 bg-neutral-50 px-6 py-4 rounded-2xl mt-4">
                  <div className="text-5xl font-black text-[#A41034]">
                    {calculateScore()}
                  </div>
                  <div className="text-left leading-none text-neutral-500 font-medium">
                    <div>sobre</div>
                    <div>{block.questions.length}</div>
                  </div>
                </div>
                <p className="text-neutral-500 mt-4 max-w-lg mx-auto">
                  {calculateScore() >= 16 ? 'Excelente raciocinio estratégico. Tienes nivel de análisis para Alta Dirección.' : calculateScore() >= 10 ? 'Rendimiento sólido, pero te faltan dominar los detalles cuantitativos u organizacionales profundos.' : 'Necesitas re-estudiar los modelos. Tu análisis tiende a caer en sesgos comunes de analista junior.'}
                </p>
              </div>

              <div className="space-y-12">
                <h3 className="text-2xl font-bold tracking-tight mb-6">Solucionario de Autoridad</h3>
                {block.questions.map((q, index) => {
                  const userAnswer = answers[q.id];
                  const isCorrect = userAnswer === q.correctOptionId;
                  const correctOption = q.options.find(o => o.id === q.correctOptionId);
                  
                  return (
                    <div key={q.id} className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200">
                      <div className="flex gap-4 items-start mb-4">
                        {isCorrect ? (
                          <div className="bg-emerald-100 text-emerald-600 p-2 rounded-full mt-1">
                            <CheckCircle2 className="w-6 h-6" />
                          </div>
                        ) : (
                          <div className="bg-red-100 text-red-600 p-2 rounded-full mt-1">
                            <AlertCircle className="w-6 h-6" />
                          </div>
                        )}
                        <div>
                          <h4 className="text-lg font-medium text-neutral-900 leading-relaxed">Pregunta {index + 1}</h4>
                          <p className="text-neutral-700 mt-1">{q.text}</p>
                        </div>
                      </div>
                      
                      <div className="pl-14 space-y-4">
                        {!isCorrect && userAnswer && (
                          <div className="p-4 rounded-lg bg-red-50/50 border border-red-100">
                            <div className="text-xs font-bold text-red-800 uppercase tracking-wider mb-1">Tu Respuesta Incorrecta:</div>
                            <div className="text-sm text-red-900">{q.options.find(o => o.id === userAnswer)?.text}</div>
                          </div>
                        )}
                        
                        <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-100">
                          <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">Respuesta Esperada:</div>
                          <div className="text-sm text-emerald-900 font-medium">{correctOption?.text}</div>
                        </div>

                        <div className="p-5 rounded-xl bg-[#1e293b] text-neutral-200 mt-6 shadow-inner">
                          <div className="text-xs font-bold text-blue-400 uppercase tracking-wide mb-2">Rationale MIT / Harvard:</div>
                          <p className="text-sm leading-relaxed text-neutral-300">{q.rationale}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
