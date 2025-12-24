
import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ChevronRight, Layout, Home, Sofa, Ruler, 
  MapPin, Phone, Mail, Instagram, Facebook, Play, Pause, Volume2, VolumeX
} from 'lucide-react';
import { Service, Project } from './types';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'services', 'video-showcase', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Réalisations', href: '#portfolio', id: 'portfolio' },
    { name: 'Notre Vision', href: '#video-showcase', id: 'video-showcase' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex flex-col group">
          <span className="text-2xl font-serif tracking-[0.2em] uppercase font-semibold leading-none group-hover:tracking-[0.25em] transition-all duration-300">Signature</span>
          <span className="text-xs tracking-[0.5em] uppercase text-stone-500 font-light mt-1 group-hover:text-stone-900 transition-colors">by Eleganza</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`relative text-[11px] uppercase tracking-[0.2em] transition-all duration-300 hover:text-stone-900 flex flex-col items-center group ${
                activeSection === link.id ? 'text-stone-900 font-semibold' : 'text-stone-500'
              }`}
            >
              <span className="group-hover:-translate-y-0.5 transition-transform duration-300">{link.name}</span>
              <span className={`h-[1px] bg-stone-900 transition-all duration-300 mt-1 ${
                activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-1/2'
              }`}></span>
            </a>
          ))}
          <a 
            href="#contact" 
            className="ml-4 bg-stone-900 text-white px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] hover:bg-stone-700 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-stone-900/20"
          >
            Réserver
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className={`md:hidden p-2 rounded-full transition-colors ${scrolled ? 'hover:bg-stone-100' : 'hover:bg-white/10 text-white'}`}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-500 origin-top ${
        isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col items-center py-10 space-y-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className={`text-sm uppercase tracking-[0.3em] transition-all duration-300 ${
                activeSection === link.id ? 'text-stone-900 font-bold border-b border-stone-900 pb-1' : 'text-stone-500'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsOpen(false)}
            className="bg-stone-900 text-white px-10 py-4 text-xs uppercase tracking-[0.2em] w-3/4 text-center active:scale-95 transition-transform"
          >
            Prendre Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
          alt="Interior Design" 
          className="w-full h-full object-cover brightness-[0.4] scale-105 animate-slow-zoom"
        />
      </div>
      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <h2 className="text-lg md:text-xl uppercase tracking-[0.4em] mb-4 opacity-0 animate-fade-in-up font-light" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
          L'art de la transformation
        </h2>
        <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight opacity-0 animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
          Sublimez Votre Quotidien
        </h1>
        <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
          De la conception 3D au suivi de chantier, Signature by Eleganza façonne des espaces qui racontent votre histoire.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center opacity-0 animate-fade-in-up" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}>
          <a href="#services" className="bg-white text-stone-900 px-10 py-4 uppercase tracking-widest text-xs hover:bg-stone-200 active:scale-95 transition-all font-medium">
            Découvrir nos services
          </a>
          <a href="#contact" className="border border-white/40 text-white px-10 py-4 uppercase tracking-widest text-xs hover:bg-white hover:text-stone-900 active:scale-95 transition-all font-medium backdrop-blur-sm">
            Prendre rendez-vous
          </a>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-[1px] h-16 bg-white mx-auto"></div>
      </div>
    </section>
  );
};

const Services = () => {
  const services: Service[] = [
    {
      id: 's1',
      title: 'Conception 3D',
      description: 'Visualisez votre futur intérieur avec un réalisme saisissant avant même le début des travaux.',
      icon: 'Layout',
      image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 's2',
      title: 'Transformation d\'Espace',
      description: 'Optimisation structurelle et esthétique pour redonner vie à vos volumes et circulations.',
      icon: 'Home',
      image: 'https://images.unsplash.com/photo-1616486341353-c5833cd717a1?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 's3',
      title: 'Fourniture & Déco',
      description: 'Une sélection exclusive de mobilier, luminaires et textiles pour une signature unique.',
      icon: 'Sofa',
      image: 'https://images.unsplash.com/photo-1583847268964-b28dc2f51ac9?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 's4',
      title: 'Suivi de Travaux',
      description: 'Gestion complète du chantier, coordination des artisans et respect rigoureux des délais.',
      icon: 'Ruler',
      image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section id="services" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-20 text-center">
          <span className="text-stone-500 uppercase tracking-widest text-sm mb-4">Notre Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif">Une Offre Clé en Main</h2>
          <div className="w-20 h-[1px] bg-stone-300 mt-6 transition-all duration-1000"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group bg-white p-8 border border-stone-100 hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center active:scale-[0.98]">
              <div className="w-16 h-16 rounded-full bg-stone-50 flex items-center justify-center mb-6 group-hover:bg-stone-900 group-hover:text-white transition-colors duration-500 group-hover:rotate-[360deg]">
                {service.icon === 'Layout' && <Layout size={24} />}
                {service.icon === 'Home' && <Home size={24} />}
                {service.icon === 'Sofa' && <Sofa size={24} />}
                {service.icon === 'Ruler' && <Ruler size={24} />}
              </div>
              <h3 className="text-2xl font-serif mb-4 group-hover:text-stone-700">{service.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-6 font-light">{service.description}</p>
              <div className="mt-auto overflow-hidden h-40 w-full relative">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VideoShowcase = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="video-showcase" className="py-24 bg-stone-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-stone-500 uppercase tracking-widest text-sm mb-4">L'Expérience Eleganza</span>
          <h2 className="text-4xl md:text-5xl font-serif">Notre Vision en Mouvement</h2>
          <div className="w-20 h-[1px] bg-stone-700 mt-6"></div>
          <p className="mt-8 max-w-2xl text-stone-400 font-light leading-relaxed">
            Plongez dans l'univers de Signature by Eleganza. Découvrez comment nous transformons des espaces bruts en chefs-d'œuvre de design à travers un suivi de travaux méticuleux.
          </p>
        </div>

        <div className="relative group aspect-video w-full max-w-5xl mx-auto bg-stone-800 shadow-2xl border border-stone-800 overflow-hidden">
          <video 
            ref={videoRef}
            className="w-full h-full object-cover"
            src="https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-elegant-design-and-furniture-39871-large.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
          />
          
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-8">
            <button 
              onClick={togglePlay}
              className="w-16 h-16 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full hover:bg-white hover:text-stone-900 transition-all transform hover:scale-110 active:scale-95"
            >
              {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
            </button>
            <button 
              onClick={toggleMute}
              className="w-16 h-16 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full hover:bg-white hover:text-stone-900 transition-all transform hover:scale-110 active:scale-95"
            >
              {isMuted ? <VolumeX size={32} /> : <Volume2 size={32} />}
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-stone-300 font-medium">Projet en cours</span>
                <h4 className="text-xl font-serif text-white mt-1">Transformation Loft Paris VII</h4>
              </div>
              <div className="text-xs text-stone-400 uppercase tracking-widest mb-1">
                Suivi de chantier : Phase 3/4
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects: Project[] = [
    { id: 1, title: 'Appartement Haussmannien', category: 'Résidentiel', image: 'https://images.unsplash.com/photo-1616137466211-f939a670bfb5?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Villa Contemporaine', category: 'Architecture d\'Intérieur', image: 'https://images.unsplash.com/photo-1600607687940-c52af084399b?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Concept Store Minimaliste', category: 'Commercial', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800' },
    { id: 4, title: 'Penthouse Azure', category: 'Luxe', image: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&q=80&w=800' },
    { id: 5, title: 'Bureau de Prestige', category: 'Espace de Travail', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800' },
    { id: 6, title: 'Loft Industriel', category: 'Transformation', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div className="max-w-xl">
            <span className="text-stone-500 uppercase tracking-widest text-sm mb-4 block">Notre Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-serif">Projets Signature</h2>
          </div>
          <button className="hidden md:flex items-center text-[11px] uppercase tracking-widest font-medium group px-4 py-2 border border-transparent hover:border-stone-200 transition-all active:scale-95">
            Tout voir <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="relative group overflow-hidden aspect-[4/5] cursor-pointer active:scale-[0.99] transition-transform duration-500 shadow-lg hover:shadow-2xl">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
                <span className="text-[10px] uppercase tracking-widest mb-2 opacity-70 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{project.category}</span>
                <h3 className="text-2xl font-serif transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{project.title}</h3>
                <div className="w-0 group-hover:w-full h-[1px] bg-white mt-4 transition-all duration-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-stone-500 uppercase tracking-widest text-sm mb-4 block">Discutons de votre projet</span>
            <h2 className="text-5xl font-serif mb-10 leading-tight">Donnons Vie à Vos Idées</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white flex items-center justify-center border border-stone-200 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-[10px] uppercase tracking-widest mb-1 group-hover:text-stone-900 transition-colors">Notre Studio</h4>
                  <p className="text-stone-500 font-light text-sm">124 Avenue des Champs-Élysées, 75008 Paris</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white flex items-center justify-center border border-stone-200 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-[10px] uppercase tracking-widest mb-1 group-hover:text-stone-900 transition-colors">Téléphone</h4>
                  <p className="text-stone-500 font-light text-sm">+33 (0)1 45 67 89 00</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white flex items-center justify-center border border-stone-200 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-[10px] uppercase tracking-widest mb-1 group-hover:text-stone-900 transition-colors">Email</h4>
                  <p className="text-stone-500 font-light text-sm">contact@signature-eleganza.com</p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-6">
              <a href="#" className="p-4 bg-white border border-stone-200 hover:bg-stone-900 hover:text-white transition-all duration-300 active:scale-90">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-4 bg-white border border-stone-200 hover:bg-stone-900 hover:text-white transition-all duration-300 active:scale-90">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="bg-white p-10 md:p-16 shadow-2xl border border-stone-100 transform transition-transform hover:-translate-y-1">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400">Nom Complet</label>
                  <input type="text" className="w-full bg-stone-50 border border-stone-200 px-6 py-4 focus:outline-none focus:border-stone-900 focus:bg-white transition-all font-light text-sm" placeholder="Jean Dupont" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400">Email</label>
                  <input type="email" className="w-full bg-stone-50 border border-stone-200 px-6 py-4 focus:outline-none focus:border-stone-900 focus:bg-white transition-all font-light text-sm" placeholder="jean@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400">Type de Projet</label>
                <div className="relative">
                  <select className="w-full bg-stone-50 border border-stone-200 px-6 py-4 focus:outline-none focus:border-stone-900 focus:bg-white transition-all font-light text-sm appearance-none cursor-pointer">
                    <option>Résidentiel</option>
                    <option>Transformation d'espace</option>
                    <option>Conception 3D uniquement</option>
                    <option>Mobilier & Décoration</option>
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-30">
                    <ChevronRight size={16} className="rotate-90" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400">Votre Message</label>
                <textarea rows={5} className="w-full bg-stone-50 border border-stone-200 px-6 py-4 focus:outline-none focus:border-stone-900 focus:bg-white transition-all font-light text-sm resize-none" placeholder="Décrivez-nous brièvement vos envies..."></textarea>
              </div>
              <button className="w-full bg-stone-900 text-white uppercase tracking-[0.4em] py-5 text-[11px] hover:bg-stone-800 active:scale-[0.98] transition-all font-medium shadow-xl hover:shadow-stone-900/20">
                Envoyer ma demande
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-24 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-12 group cursor-pointer inline-block">
          <span className="text-3xl text-white font-serif tracking-[0.2em] uppercase font-semibold leading-none">Signature</span>
          <span className="block text-xs tracking-[0.5em] uppercase text-stone-500 font-light mt-2 group-hover:text-stone-300 transition-colors">by Eleganza</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-10 mb-16 text-[10px] uppercase tracking-[0.2em]">
          {['Accueil', 'Services', 'Réalisations', 'Notre Vision', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-white transition-colors relative group">
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="w-full h-[1px] bg-stone-800/50 mb-10"></div>
        
        <p className="text-[10px] tracking-[0.3em] font-light opacity-30">
          © {new Date().getFullYear()} Signature by Eleganza. Excellence en Architecture d'Intérieur.
        </p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-stone-900 selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <VideoShowcase />
      <Portfolio />
      <Contact />
      <Footer />
      
      {/* Global CSS for Animations */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s linear infinite alternate;
        }
      `}</style>
    </div>
  );
}
