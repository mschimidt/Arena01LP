import { MessageCircle, CalendarDays, MapPin, Camera, ChevronRight, Trophy, Users } from 'lucide-react';

function App() {
  const whatsappNumber = "5511999999999";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20Arena%2001!`;

  return (
    <div className="min-h-screen bg-[var(--color-arena-dark)] selection:bg-arena-green selection:text-arena-dark flex flex-col font-sans">
      
      {/* Header */}
      <header className="absolute top-0 w-full z-50 p-6 flex justify-between items-center max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center gap-2">
          {/* Using text for logo placeholder until actual image is loaded, but styled to match */}
          <div className="w-10 h-12 bg-arena-green rounded-b-full rounded-t-sm flex items-center justify-center font-bold text-arena-dark text-xl">
            A1
          </div>
          <span className="text-2xl font-black tracking-tight font-outfit uppercase">
            Arena<span className="text-arena-green">01</span>
          </span>
        </div>
        <a 
          href={whatsappLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md px-5 py-2.5 rounded-full font-medium text-sm border border-white/10"
        >
          <MessageCircle size={18} className="text-arena-green" />
          Fale Conosco
        </a>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 px-6 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[url('/hero_bg.png')] bg-cover bg-center bg-no-repeat opacity-60 z-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-arena-dark/40 via-arena-dark/80 to-arena-dark z-10 pointer-events-none" />
        
        {/* Abstract background blobs for visual interest */}
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-arena-green/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-yellow-500/10 blur-[120px] rounded-full mix-blend-screen" />
        
        <div className="relative z-20 max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-arena-green animate-fade-in-up">
            <MapPin size={16} />
            <span>A melhor arena de futevôlei da região</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black font-outfit leading-tight tracking-tight text-white drop-shadow-xl animate-fade-in-up animation-delay-100">
            O FUTEVÔLEI<br/>LEVADO A <span className="text-transparent bg-clip-text bg-gradient-to-r from-arena-green to-yellow-400">SÉRIO.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-inter animate-fade-in-up animation-delay-200">
            Jogue, treine e evolua na arena com a melhor estrutura. Infraestrutura premium para quem respira esporte.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up animation-delay-300">
            <a 
              href={whatsappLink} 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-arena-green hover:bg-lime-400 text-arena-dark font-bold px-8 py-4 rounded-full flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(184,224,0,0.3)]"
            >
              <MessageCircle size={24} />
              Agendar meu horário
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black font-outfit uppercase">Nossa Estrutura</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Escolha como você quer vivenciar a experiência Arena 01.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1: Aulas */}
            <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:border-arena-green/30 transition-colors">
              <div className="absolute top-0 right-0 w-64 h-64 bg-arena-green/5 blur-[80px] rounded-full group-hover:bg-arena-green/10 transition-colors" />
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-arena-green">
                  <Trophy size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold font-outfit mb-3">Escolinha & Aulas</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Do iniciante ao avançado. Aprenda os fundamentos, refine sua técnica e evolua seu jogo com os melhores professores da região, em turmas reduzidas.
                  </p>
                </div>
                <ul className="space-y-3 text-gray-300 font-medium">
                  <li className="flex items-center gap-3"><ChevronRight size={18} className="text-arena-green" /> Aulas práticas focadas em fundamento</li>
                  <li className="flex items-center gap-3"><ChevronRight size={18} className="text-arena-green" /> Turmas divididas por nível</li>
                  <li className="flex items-center gap-3"><ChevronRight size={18} className="text-arena-green" /> Acompanhamento de evolução</li>
                </ul>
                <div className="pt-4">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-white hover:text-arena-green transition-colors">
                    Quero aprender <ChevronRight size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2: Day Use */}
            <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:border-yellow-400/30 transition-colors">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/5 blur-[80px] rounded-full group-hover:bg-yellow-400/10 transition-colors" />
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-yellow-400">
                  <Users size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold font-outfit mb-3">Day-Use & Locação</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Junte seus amigos para uma experiência premium. Alugue nossa quadra e tenha um espaço exclusivo com areia de qualidade e estrutura completa para o seu jogo.
                  </p>
                </div>
                <ul className="space-y-3 text-gray-300 font-medium">
                  <li className="flex items-center gap-3"><ChevronRight size={18} className="text-yellow-400" /> Areia premium tratada</li>
                  <li className="flex items-center gap-3"><ChevronRight size={18} className="text-yellow-400" /> Iluminação LED de alta performance</li>
                  <li className="flex items-center gap-3"><ChevronRight size={18} className="text-yellow-400" /> Ducha e espaço de convivência</li>
                </ul>
                <div className="pt-4">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-white hover:text-yellow-400 transition-colors">
                    Reservar quadra <ChevronRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Expansion Spoiler */}
      <section className="py-24 px-6 bg-black relative border-y border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/expansion_bg.png')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-gray-300 backdrop-blur-sm border border-white/10">
              O Futuro é agora
            </div>
            <h2 className="text-4xl md:text-6xl font-black font-outfit leading-tight">
              A MAIOR ARENA DA<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-arena-green to-yellow-400">REGIÃO ESTÁ CHEGANDO.</span>
            </h2>
            <p className="text-xl text-gray-300 font-light leading-relaxed max-w-2xl">
              Nossa história está apenas começando. Hoje, entregamos excelência em nossa quadra exclusiva. Em breve, você fará parte do maior complexo esportivo, <strong className="text-white">com 7 quadras de padrão internacional.</strong>
            </p>
            <div className="pt-6">
              <a 
                href={whatsappLink} 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-200 text-black font-bold px-8 py-4 rounded-full inline-flex items-center gap-3 transition-colors"
              >
                Faça parte da nossa história hoje
                <ChevronRight size={20} />
              </a>
            </div>
          </div>
          
          {/* A conceptual layout graphic representing 7 courts */}
          <div className="hidden lg:grid grid-cols-3 gap-3 p-8 glass rounded-[2rem] rotate-12 scale-110 opacity-80">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className={`h-32 w-16 rounded-lg border-2 ${i === 1 ? 'border-arena-green bg-arena-green/20' : 'border-white/20 bg-white/5'} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-x-0 top-1/2 border-t border-white/20"></div>
                <div className="absolute w-6 h-6 border rounded-full border-white/20"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 pt-16 pb-8 px-6 bg-[var(--color-arena-dark)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black tracking-tight font-outfit uppercase">
                Arena<span className="text-arena-green">01</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-md">
              A melhor estrutura para futevôlei da região. Venha evoluir seu jogo e fazer parte da nossa comunidade.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors text-white">
                <Camera size={20} />
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors text-white">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-arena-green transition-colors">Aulas</a></li>
              <li><a href="#" className="hover:text-arena-green transition-colors">Aluguel de Quadra</a></li>
              <li><a href="#" className="hover:text-arena-green transition-colors">A Expansão</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Contato</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-arena-green shrink-0 mt-1" />
                <span>Rua Exemplo, 123 - Bairro<br/>Sua Cidade - UF</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={20} className="text-arena-green shrink-0" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <CalendarDays size={20} className="text-arena-green shrink-0" />
                <span>Segunda a Domingo</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Arena 01 Futevôlei. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
