import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Users, 
  Briefcase, 
  Shield, 
  Calendar, 
  Wallet, 
  MessageSquare, 
  Play, 
  ShoppingBag, 
  Copy, 
  Check,
  Menu,
  X,
  ChevronRight,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVER_IP = "123.456.78.90:22003";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(SERVER_IP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navLinks = [
    { name: 'Home', href: '#inicio' },
    { name: 'About', href: '#sobre' },
    { name: 'Gallery', href: '#galeria' },
    { name: 'Shop', href: '#' },
    { name: 'Contact', href: '#footer' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg shadow-lg shadow-primary/20">
              <Building2 className="text-white w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              JARDIM <span className="text-primary">PAULISTA</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-semibold hover:text-primary transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#" 
              className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-primary/25"
            >
              ACESSAR LOJA
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-primary text-white text-center py-4 rounded-xl font-bold text-lg"
              >
                ACESSAR LOJA
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.postimg.cc/QNSkd4Pk/background.png" 
            alt="Jardim Paulista Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-white"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-6xl md:text-8xl font-black mb-4 tracking-tighter">
              JARDIM <span className="text-primary">PAULISTA</span> RP
            </h1>
            <p className="text-xl md:text-2xl font-light mb-10 text-slate-200 max-w-2xl mx-auto">
              Sua nova experiência definitiva no GTRP. Realismo, seriedade e uma comunidade apaixonada esperam por você.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#" 
                className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 group shadow-2xl shadow-primary/40"
              >
                <ShoppingBag className="w-5 h-5" />
                Acessar Loja
              </a>
              <a 
                href="#" 
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                Discord
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Sobre a Cidade */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Bem-vindo à Cidade</span>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Roleplay Sério com <br />
                <span className="text-primary">Qualidade Profissional</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                O Jardim Paulista RP foi fundado com o objetivo de elevar o nível do roleplay no MTA. Nossa equipe staff é dedicada 24/7 para garantir que sua experiência seja imersiva, justa e livre de anti-RP.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: <Wallet />, title: 'Economia Ativa', desc: 'Sistemas financeiros realistas e balanceados.' },
                  { icon: <Briefcase />, title: 'Empregos Únicos', desc: 'Dezenas de profissões legais e ilegais.' },
                  { icon: <Shield />, title: 'Segurança Total', desc: 'Corporações policiais treinadas e equipadas.' },
                  { icon: <Calendar />, title: 'Eventos Diários', desc: 'Ações e eventos que movimentam a cidade.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://i.postimg.cc/QNSkd4Pk/background.png" 
                  alt="RP Scene" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                        <img src="https://i.postimg.cc/QNSkd4Pk/background.png" alt="user" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="font-bold text-sm">+500 Jogadores</p>
                    <p className="text-xs text-green-500 font-semibold flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      Online Agora
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria Section */}
      <section id="galeria" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Explore a Metrópole</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-4">Os Melhores <span className="text-primary">Spots da Cidade</span></h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Uma coleção exclusiva dos locais mais icônicos e momentos inesquecíveis capturados em nossa metrópole. Sinta a vibração de Jardim Paulista.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "Pôr do Sol no Centro",
              "Vida Noturna",
              "Distrito Industrial",
              "Orla da Praia",
              "Encontro de Lowriders",
              "Operação Policial",
              "Negócios de Luxo",
              "Subúrbio Detalhado",
              "Vista Aérea",
              "Corrida Clandestina",
              "Praça Central",
              "Arquitetura Moderna"
            ].map((label, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="aspect-video md:aspect-square rounded-2xl overflow-hidden bg-slate-100 shadow-sm group relative cursor-pointer"
              >
                <img 
                  src="https://i.postimg.cc/QNSkd4Pk/background.png" 
                  alt={label} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white text-xs font-bold uppercase tracking-wider">{label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Como Conectar */}
      <section id="conectar" className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-extrabold mb-12">Como Começar sua Jornada</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { step: '01', title: 'Abra seu MTA', desc: 'Certifique-se de estar na versão mais recente.' },
              { step: '02', title: 'Adicione o IP', desc: 'Vá em "Quick Connect" ou "Server Browser".' },
              { step: '03', title: 'Conecte-se', desc: 'Crie seu personagem e comece sua história.' }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden group">
                <span className="absolute -top-4 -right-4 text-8xl font-black text-slate-50 group-hover:text-primary/5 transition-colors">
                  {item.step}
                </span>
                <div className="relative z-10">
                  <h4 className="font-bold text-xl mb-2">{item.title}</h4>
                  <p className="text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-2 rounded-2xl shadow-xl border border-primary/20 max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center gap-4 p-4">
              <div className="flex-1 flex items-center gap-3 bg-slate-100 px-6 py-4 rounded-xl">
                <MapPin className="text-primary w-5 h-5" />
                <code className="font-mono font-bold text-lg text-slate-700">{SERVER_IP}</code>
              </div>
              <button 
                onClick={copyToClipboard}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold transition-all ${
                  copied ? 'bg-green-500 text-white' : 'bg-primary hover:bg-primary-dark text-white'
                }`}
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                {copied ? 'Copiado!' : 'Copiar IP'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="bg-primary pt-16 pb-8 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-white flex items-center justify-center rounded-lg">
                  <Building2 className="text-primary w-6 h-6" />
                </div>
                <span className="font-display font-bold text-2xl tracking-tight">
                  JARDIM PAULISTA
                </span>
              </div>
              <p className="text-white/70 max-w-md leading-relaxed">
                A melhor experiência de Roleplay no MTA. Uma cidade pensada para jogadores que buscam imersão, seriedade e diversão de alto nível.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
              <ul className="space-y-4 text-white/70">
                <li><a href="#inicio" className="hover:text-white transition-colors">Início</a></li>
                <li><a href="#sobre" className="hover:text-white transition-colors">Sobre a Cidade</a></li>
                <li><a href="#galeria" className="hover:text-white transition-colors">Galeria</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Loja Oficial</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Regras do Servidor</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Comunidade</h4>
              <ul className="space-y-4 text-white/70">
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Discord Oficial</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">YouTube</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Suporte</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <p>© {new Date().getFullYear()} Jardim Paulista RP. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Termos de Uso</a>
              <a href="#" className="hover:text-white">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
