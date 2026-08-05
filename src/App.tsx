import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, HelpCircle } from 'lucide-react';
import { allQuestions, getRandomQuestions, Question } from './data';

type AppState = 'START' | 'QUIZ' | 'RESULT';

export default function App() {
  const [appState, setAppState] = useState<AppState>('START');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const startQuiz = (count: number) => {
    setQuestions(count === allQuestions.length ? allQuestions : getRandomQuestions(count));
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setAppState('QUIZ');
  };

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    
    if (index === questions[currentQuestionIndex].correctOptionIndex) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setAppState('RESULT');
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = questions.length > 0 ? ((currentQuestionIndex) / questions.length) * 100 : 0;

  return (
    <div className="h-screen w-full bg-[#FAF9F6] text-black font-sans flex flex-col overflow-hidden border-[8px] md:border-[16px] border-black">
      {/* Header */}
      <div className="h-20 md:h-24 bg-[#FFD100] border-b-[4px] md:border-b-8 border-black flex items-center justify-between px-4 md:px-10 shrink-0">
        <div className="flex items-center gap-2 md:gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-black flex items-center justify-center transform rotate-3">
            <span className="text-white font-black text-xl md:text-2xl">6</span>
          </div>
          <h1 className="text-xl md:text-3xl font-black uppercase tracking-tighter italic">Class 6 Tech Quiz</h1>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] md:text-xs font-black uppercase tracking-widest bg-black text-white px-2 py-0.5">
            {appState === 'QUIZ' ? 'Score' : 'Session 2026-27'}
          </span>
          {appState === 'QUIZ' && (
            <span className="text-lg md:text-xl font-bold font-mono">{score}</span>
          )}
        </div>
      </div>

      {appState === 'START' && (
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 p-8 md:p-12 flex flex-col items-center justify-center relative bg-[#FAF9F6]">
            <div className="absolute -top-10 -left-10 text-[200px] font-black text-black opacity-[0.03] select-none">?</div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic mb-4 text-center z-10">Ready to test?</h2>
            <p className="text-xl font-bold mb-12 text-center uppercase tracking-widest z-10">Master MS PowerPoint and Excel</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl z-10">
              <button onClick={() => startQuiz(10)} className="group relative p-8 border-4 border-black bg-white hover:bg-black transition-colors cursor-pointer text-center flex flex-col items-center justify-center min-h-[160px]">
                <span className="absolute -top-4 -left-4 w-12 h-12 border-4 border-black bg-[#FFD100] flex items-center justify-center font-black text-xl group-hover:text-black">10</span>
                <p className="text-2xl font-black uppercase group-hover:text-white">Quick Quiz</p>
              </button>
              <button onClick={() => startQuiz(20)} className="group relative p-8 border-4 border-black bg-[#FFD100] hover:bg-black transition-colors cursor-pointer text-center flex flex-col items-center justify-center min-h-[160px]">
                <span className="absolute -top-4 -left-4 w-12 h-12 border-4 border-black bg-white flex items-center justify-center font-black text-xl group-hover:text-black">20</span>
                <p className="text-2xl font-black uppercase group-hover:text-white">Challenge</p>
              </button>
              <button onClick={() => startQuiz(allQuestions.length)} className="group relative p-8 border-4 border-black bg-white hover:bg-black transition-colors cursor-pointer text-center flex flex-col items-center justify-center min-h-[160px]">
                <span className="absolute -top-4 -left-4 w-12 h-12 border-4 border-black bg-[#FFD100] flex items-center justify-center font-black text-xl group-hover:text-black">60</span>
                <p className="text-2xl font-black uppercase group-hover:text-white">Master Mode</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {appState === 'QUIZ' && currentQuestion && (
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 p-6 md:p-12 flex flex-col relative overflow-y-auto bg-white">
            <div className="absolute -top-10 -left-10 text-[150px] md:text-[200px] font-black text-black opacity-[0.03] select-none">
              {currentQuestionIndex + 1}
            </div>
            
            <div className="mb-6 flex flex-wrap items-center gap-4 relative z-10 mt-2">
              <span className="px-3 py-1 bg-black text-white text-xs font-bold uppercase tracking-widest">
                Question {currentQuestionIndex + 1} / {questions.length}
              </span>
              <span className={`px-3 py-1 border-2 border-black text-black text-xs font-bold uppercase tracking-widest ${currentQuestion.difficulty === 'Challenging' ? 'bg-[#FFD100]' : 'bg-white'}`}>
                {currentQuestion.difficulty}
              </span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-12 relative z-10">{currentQuestion.text}</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-6 mt-auto mb-auto relative z-10">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrect = currentQuestion.correctOptionIndex === index;
                const hasAnswered = selectedOption !== null;
                
                let containerClass = "group relative p-6 border-4 border-black transition-colors ";
                let letterBg = "bg-[#FFD100]";
                let letterText = "text-black";
                let textClass = "text-xl font-bold ";
                
                if (!hasAnswered) {
                  containerClass += "bg-white hover:bg-black cursor-pointer";
                  textClass += "group-hover:text-white";
                } else if (isCorrect) {
                  containerClass += "bg-[#FFD100] border-black";
                  letterBg = "bg-black";
                  letterText = "text-white";
                } else if (isSelected && !isCorrect) {
                  containerClass += "bg-black border-black text-white";
                  letterBg = "bg-white";
                  letterText = "text-black";
                  textClass += "text-white";
                } else {
                  containerClass += "bg-gray-100 border-gray-300 opacity-50";
                  letterBg = "bg-gray-300 border-gray-300";
                  textClass += "text-gray-400";
                }
                
                const letters = ['A', 'B', 'C', 'D'];

                return (
                  <button 
                    key={index}
                    onClick={() => handleOptionSelect(index)}
                    disabled={hasAnswered}
                    className={`text-left flex items-center justify-between gap-4 ${containerClass}`}
                  >
                    <span className={`absolute -top-4 -left-4 w-10 h-10 border-4 border-black flex items-center justify-center font-black ${letterBg} ${letterText}`}>
                      {letters[index]}
                    </span>
                    <p className={`flex-1 ${textClass}`}>{option}</p>
                    {hasAnswered && isCorrect && (
                      <span className="shrink-0 px-2 py-1 bg-black text-[#FFD100] text-xs font-black uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_0px_rgba(255,209,0,1)]">
                        Correct
                      </span>
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <span className="shrink-0 px-2 py-1 bg-white text-black text-xs font-black uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        Incorrect
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Right Sidebar */}
          <div className="hidden lg:flex w-80 bg-white border-l-8 border-black flex-col overflow-y-auto shrink-0">
            <div className="p-6 border-b-4 border-black bg-[#f0f0f0]">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-4">Progress</h3>
              <div className="flex gap-1 h-3 bg-white border-2 border-black p-0.5">
                {Array.from({ length: 12 }).map((_, i) => {
                  const percent = i / 12;
                  const currentPercent = currentQuestionIndex / questions.length;
                  let bg = 'bg-gray-200';
                  if (percent < currentPercent) bg = 'bg-black';
                  else if (Math.abs(percent - currentPercent) < 0.08) bg = 'bg-[#FFD100]';
                  return <div key={i} className={`flex-1 ${bg}`} />
                })}
              </div>
              <p className="text-[10px] mt-2 font-bold opacity-50 italic">{Math.round(progress)}% Complete</p>
            </div>
            <div className="flex-1 p-4 grid grid-cols-5 gap-2 content-start overflow-y-auto">
              {questions.map((_, i) => {
                let boxClass = "w-10 h-10 flex items-center justify-center text-[10px] font-black shrink-0 ";
                if (i < currentQuestionIndex) boxClass += "border-2 border-black bg-black text-white";
                else if (i === currentQuestionIndex) boxClass += "border-4 border-black bg-[#FFD100] text-black";
                else boxClass += "border border-gray-300 bg-white text-gray-400 font-bold";
                return (
                  <div key={i} className={boxClass}>{i + 1}</div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {appState === 'RESULT' && (
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 p-8 md:p-12 flex flex-col items-center justify-center relative bg-white">
            <div className="absolute -top-10 -left-10 text-[200px] font-black text-black opacity-[0.03] select-none">!</div>
            
            <div className="bg-[#FFD100] border-8 border-black p-8 md:p-12 flex flex-col items-center max-w-2xl w-full text-center relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] z-10">
              <div className="absolute -top-6 md:-top-8 bg-black text-white border-4 border-black px-6 py-2 font-black uppercase tracking-widest text-lg md:text-xl">
                Results
              </div>
              <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter italic mb-4 mt-6 text-center">Quiz Complete</h2>
              
              <div className="text-[80px] md:text-[100px] font-black leading-none mb-6 font-mono">
                {score}<span className="text-4xl md:text-5xl opacity-50">/{questions.length}</span>
              </div>
              
              <p className="text-xl md:text-2xl font-bold uppercase tracking-widest mb-12">
                {score === questions.length ? 'Perfect score!' :
                 score > questions.length * 0.7 ? 'Great job!' :
                 'Good effort!'}
              </p>

              <button
                onClick={() => setAppState('START')}
                className="w-full md:w-auto px-12 py-4 bg-white border-4 border-black font-black uppercase text-xl hover:bg-black hover:text-white transition-colors"
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer for Quiz */}
      {appState === 'QUIZ' && (
        <div className="min-h-20 md:h-24 bg-white border-t-[4px] md:border-t-8 border-black flex flex-col md:flex-row items-center justify-between px-4 md:px-10 shrink-0 py-4 gap-4 z-20">
          <div className="w-full md:w-auto">
            {selectedOption !== null && (
              !showExplanation ? (
                <button
                  onClick={() => setShowExplanation(true)}
                  className="w-full md:w-auto px-6 py-2 md:py-3 border-4 border-black font-black uppercase text-xs md:text-sm hover:translate-y-1 bg-white transition-transform flex items-center justify-center gap-2"
                >
                  <HelpCircle className="w-4 h-4" /> Why is this correct?
                </button>
              ) : (
                <div className="bg-[#FFD100] border-4 border-black p-3 font-bold text-xs md:text-sm">
                  {currentQuestion.explanation}
                </div>
              )
            )}
          </div>
          <div className="w-full md:w-auto flex justify-end">
            {selectedOption !== null ? (
              <button
                onClick={nextQuestion}
                className="w-full md:w-auto px-8 md:px-12 py-3 bg-[#FFD100] border-4 border-black font-black uppercase text-xs md:text-sm hover:translate-x-1 transition-transform"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Next Question →' : 'See Results →'}
              </button>
            ) : (
              <div className="px-8 md:px-12 py-3 bg-gray-200 border-4 border-gray-300 text-gray-400 font-black uppercase text-xs md:text-sm cursor-not-allowed hidden md:block">
                Select an option
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

