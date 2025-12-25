
import React from 'react';
import { Heart, ChevronDown, Sparkles } from 'lucide-react';
import { GIFTS } from './constants';
import GiftCard from './components/GiftCard';

const App: React.FC = () => {
  const scrollToContent = () => {
    document.getElementById('letter-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-white">
        {/* Subtle Decorative Elements instead of large images */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-300 rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-red-600 text-xs font-bold tracking-[0.2em] uppercase mb-8">
            <Sparkles className="w-4 h-4" />
            Edición Especial 2025
          </div>
          
          <h1 className="text-6xl md:text-8xl font-serif-elegant font-light text-gray-900 mb-6 leading-tight">
            Feliz Navidad,<br />
            <span className="italic text-red-600 font-semibold">Hermano</span>
          </h1>
          
          <p className="max-w-xl mx-auto text-gray-500 text-lg font-light leading-relaxed mb-12">
            Un detalle digital exclusivo para celebrar tu apoyo incondicional y agradecerte por ser el mejor compañero de vida.
          </p>
          
          <button 
            onClick={scrollToContent}
            className="group flex flex-col items-center gap-4 text-gray-400 hover:text-red-500 transition-colors"
          >
            <span className="text-xs font-bold tracking-widest uppercase">Descubrir</span>
            <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center group-hover:border-red-200 group-hover:bg-red-50 transition-all">
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </div>
          </button>
        </div>
      </section>

      {/* Letter Section */}
      <section id="letter-section" className="py-24 bg-white border-y border-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-white border border-gray-100 p-10 md:p-20 rounded-[2rem] shadow-2xl shadow-red-500/5">
            <div className="flex justify-center mb-12">
              <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center transform rotate-12">
                <Heart className="w-8 h-8 fill-current" />
              </div>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif-elegant font-bold text-center text-gray-900 mb-12">
              Para ti, con todo mi cariño
            </h2>
            
            <div className="space-y-6 text-gray-600 leading-loose text-lg font-light italic">
              <p>
                Hermano, no existen palabras suficientes para expresar todo mi agradecimiento hacia ti, 
                este mensaje sera un poco ficticio ya que se que existe la posibilidad de que esto se lo 
                muestres a otras personas, pero tú más que nadie sabe el amor, cariño y aprecio que te tengo. 
              </p>
              <p>
                Eres un pilar fundamental en mi vida, te quieroo un monto. Este regalo es mucho más que algo material. 
                Te amo y valoro un monto. ¡Eres el mejor hermano del mundo!
              </p>
            </div>
            
            <div className="mt-16 pt-10 border-t border-gray-50 text-center">
              <p className="font-serif-elegant italic text-gray-400 text-xl">
                Tu hermano que te quiere
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gifts Grid Section */}
      <section className="py-24 bg-[#fafafa]">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-20">
            <h2 className="text-4xl font-serif-elegant font-bold text-gray-900 mb-6">✨ Tu Regalo Incluye ✨</h2>
            <p className="text-gray-500 font-light">
              He diseñado estos accesos y beneficios pensando exclusivamente en potenciar tus ideas y brindarte lo mejor de mi trabajo.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {GIFTS.map((gift) => (
              <GiftCard key={gift.id} gift={gift} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center mb-6">
            <Heart className="w-6 h-6 text-red-200 fill-current" />
          </div>
          <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">
            Hecho con mucho amor para ti.
          </p>
          <p className="text-gray-300 text-[10px] mt-4 tracking-[0.3em] font-bold">
            NAVIDAD 2025 © PROYECTO PERSONAL
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
