import React from 'react';
import { Check, Star, ShieldCheck, Clock, ShoppingCart, MessageCircle } from 'lucide-react';

interface SalesPageProps {
  personalizedAnalysis: string;
}

export const SalesPage: React.FC<SalesPageProps> = ({ personalizedAnalysis }) => {
  const scrollToOffer = () => {
    document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white animate-fade-in overflow-x-hidden pb-24 md:pb-0">
      
      {/* Mobile Sticky Bottom Bar - Only visible on mobile */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-emerald-100 p-3 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] z-50 md:hidden flex items-center justify-between gap-3 safe-area-pb">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 line-through">R$ 97,00</span>
          <span className="text-xl font-black text-emerald-600 leading-none">R$ 19,90</span>
        </div>
        <button 
          onClick={scrollToOffer}
          className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg text-sm uppercase tracking-wide shadow-lg flex-1 animate-pulse"
        >
          Quero Emagrecer
        </button>
      </div>

      {/* Top Warning Bar */}
      <div className="bg-red-600 text-white text-center py-2 text-xs md:text-sm font-bold uppercase tracking-wider px-2 sticky top-0 z-40">
        ⚠️ Atenção: Este vídeo sairá do ar hoje às 23:59
      </div>

      {/* Hero Section */}
      <section className="pt-6 pb-12 px-4 max-w-4xl mx-auto text-center">
        <div className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs md:text-sm font-bold mb-4 border border-yellow-300">
          REVELADO: O Segredo do "Ritmo Metabólico"
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-4 md:mb-6">
          Desbloqueie seu Corpo para <span className="text-red-600">Queimar Gordura</span> Enquanto Você Dorme
        </h1>
        <p className="text-base md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Sem passar fome, sem exercícios malucos e sem efeito sanfona. Um método 100% natural baseado na bioquímica do seu organismo.
        </p>

        {/* AI Analysis Card - The Hook */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl p-5 mb-8 text-left max-w-3xl mx-auto shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] md:text-xs font-bold px-3 py-1 rounded-bl-lg">
            RELATÓRIO PERSONALIZADO
          </div>
          <div className="flex items-start gap-3 md:gap-4">
            <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-emerald-800 font-bold text-base md:text-lg mb-1 md:mb-2">Análise do seu Perfil:</h3>
              <p className="text-slate-700 italic text-sm md:text-base leading-relaxed">
                "{personalizedAnalysis}"
              </p>
            </div>
          </div>
        </div>

        {/* VSL Video Real */}
        <div className="w-full -mx-4 md:mx-auto md:w-full md:rounded-xl shadow-lg md:shadow-2xl relative overflow-hidden bg-slate-900 border-y-4 md:border-4 border-slate-100 md:border-white aspect-video">
           <video 
            className="w-full h-full object-cover"
            controls
            autoPlay
            muted
            playsInline
            loop
            poster="https://images.pexels.com/photos/4498606/pexels-photo-4498606.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          >
            <source src="https://videos.pexels.com/video-files/5927896/5927896-hd_1920_1080_30fps.mp4" type="video/mp4" />
            Seu navegador não suporta a tag de vídeo.
          </video>
        </div>
        <p className="mt-3 text-xs md:text-sm text-slate-500 font-medium px-4">🔊 Toque para ligar o som e ouvir a explicação.</p>

        {/* CTA Button (Hidden on Mobile if using sticky bar, but kept for desktop or as secondary) */}
        <div className="mt-8 md:mt-12 hidden md:block animate-bounce">
          <button onClick={scrollToOffer} className="bg-green-600 hover:bg-green-500 text-white text-xl md:text-2xl font-extrabold py-6 px-12 rounded-lg shadow-xl shadow-green-200 transition-transform transform hover:-translate-y-1 w-full md:w-auto">
            SIM! QUERO ACESSAR O MÉTODO
          </button>
        </div>
        
        {/* Mobile Inline Button (Non-sticky alternative for flow) */}
        <div className="mt-6 md:hidden px-4">
           <button onClick={scrollToOffer} className="w-full bg-green-600 text-white text-lg font-extrabold py-4 rounded-lg shadow-lg">
            SIM! QUERO EMAGRECER
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 md:gap-6 text-slate-400 text-xs md:text-sm grayscale opacity-70">
           <img src="https://via.placeholder.com/50x25?text=Visa" alt="Visa" className="h-6" />
           <img src="https://via.placeholder.com/50x25?text=Master" alt="Master" className="h-6" />
           <img src="https://via.placeholder.com/50x25?text=Pix" alt="Pix" className="h-6" />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 md:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-10 text-slate-800 leading-tight">
            Por que o Método Vitalize Funciona <br/> <span className="text-emerald-600">Onde Outros Falharam?</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 md:mb-6 text-emerald-600">
                <Clock className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-3">Resultados Rápidos</h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Aprenda a ativar as enzimas que queimam gordura nas primeiras 24 horas. Sinta o desinchaço já na primeira manhã.
              </p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
               <div className="w-12 h-12 md:w-14 md:h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 md:mb-6 text-emerald-600">
                <Check className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-3">Sem Passar Fome</h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Você vai comer comidas deliciosas. O segredo não é a quantidade, mas a combinação química dos alimentos certos.
              </p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
               <div className="w-12 h-12 md:w-14 md:h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 md:mb-6 text-emerald-600">
                <ShieldCheck className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-3">Saúde Restaurada</h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Além da estética, regule seu intestino, melhore o sono e tenha energia de sobra para aproveitar o dia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12">Quem aplicou, aprovou!</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 shadow-sm text-left md:text-center">
              <div className="flex text-yellow-400 mb-4 md:justify-center">
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
              </div>
              <p className="text-slate-700 italic mb-4 text-sm md:text-base">"Eu achava que tinha 'osso largo' ou genética ruim. Depois de 2 semanas aplicando o protocolo, minhas calças 44 caíram sozinhas. Incrível!"</p>
              <div className="font-bold text-slate-900 text-sm md:text-base">- Maria Silva, 34 anos</div>
            </div>
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 shadow-sm text-left md:text-center">
              <div className="flex text-yellow-400 mb-4 md:justify-center">
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
                <Star className="fill-current w-4 h-4 md:w-5 md:h-5" />
              </div>
              <p className="text-slate-700 italic mb-4 text-sm md:text-base">"Já tinha tentado de tudo. Low carb, jejum... nada funcionava a longo prazo. O Vitalize mudou minha relação com a comida."</p>
              <div className="font-bold text-slate-900 text-sm md:text-base">- Ana Paula, 42 anos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section id="offer" className="py-12 md:py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-3xl mx-auto px-4 relative z-10 text-center">
          
          <div className="inline-block bg-red-600 text-white font-bold py-1 px-4 rounded-full text-xs md:text-sm mb-6 animate-pulse">
            OFERTA EXCLUSIVA: SÓ HOJE
          </div>

          <div className="bg-white text-slate-900 rounded-3xl p-6 md:p-12 shadow-2xl border-4 border-emerald-500 relative">
            {/* Discount Badge */}
            <div className="absolute -top-4 -right-2 md:-top-6 md:-right-6 bg-yellow-400 text-yellow-900 w-16 h-16 md:w-24 md:h-24 rounded-full flex flex-col items-center justify-center font-bold rotate-12 shadow-lg z-20">
              <span className="text-lg md:text-2xl">-80%</span>
              <span className="text-[10px] md:text-xs uppercase">OFF</span>
            </div>

            <h3 className="text-xl md:text-3xl font-bold mb-2">Protocolo Vitalize Completo</h3>
            <p className="text-slate-500 mb-6 text-sm md:text-base">+ 3 Bônus Exclusivos</p>

            <div className="flex flex-col items-center justify-center mb-6 md:mb-8">
              <span className="text-slate-400 text-base md:text-lg line-through">De R$ 97,00</span>
              <div className="flex flex-col items-center text-emerald-600 font-black mt-2 md:mt-4">
                <span className="text-lg md:text-xl text-slate-500 font-bold uppercase tracking-widest mb-1">Por Apenas</span>
                <span className="text-6xl md:text-9xl leading-none tracking-tighter drop-shadow-sm">
                  <span className="text-2xl md:text-3xl align-top mr-1">R$</span>
                  19,90
                </span>
              </div>
              <span className="text-white bg-emerald-500 font-bold mt-3 md:mt-4 px-4 py-1 rounded-full text-xs md:text-sm uppercase tracking-wide shadow-md">Pagamento Único</span>
            </div>

            <button className="w-full bg-green-500 hover:bg-green-400 text-white text-lg md:text-2xl font-black py-4 md:py-5 px-4 md:px-8 rounded-xl shadow-xl transition-all hover:scale-105 mb-4 flex items-center justify-center gap-2 md:gap-3">
              <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
              QUERO ME INSCREVER
            </button>

            <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Compra 100% Segura
            </div>
          </div>

          {/* Guarantee */}
          <div className="mt-8 md:mt-12 flex flex-col items-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-800 rounded-full flex items-center justify-center border-2 border-slate-700 mb-4">
              <span className="text-2xl md:text-3xl font-black text-white">7</span>
            </div>
            <h4 className="text-lg md:text-xl font-bold mb-2">Garantia Incondicional de 7 Dias</h4>
            <p className="text-slate-400 text-sm md:text-base max-w-lg leading-relaxed">
              Se você não amar o conteúdo, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-600 py-8 md:py-12 text-center text-xs md:text-sm px-4 pb-28 md:pb-12">
        <p className="mb-4">
          Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. <br/>
          Os resultados podem variar de pessoa para pessoa.
        </p>
        <p>Copyright © 2024 Vitalize. Todos os direitos reservados.</p>
        <div className="mt-4 space-x-4">
          <a href="#" className="hover:text-slate-400">Termos de Uso</a>
          <a href="#" className="hover:text-slate-400">Políticas de Privacidade</a>
        </div>
      </footer>

    </div>
  );
};