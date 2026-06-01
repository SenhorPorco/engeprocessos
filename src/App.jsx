import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { 
  Sofa, 
  ShieldCheck, 
  Sparkles, 
  Calendar, 
  CreditCard, 
  Clock, 
  Phone, 
  ChevronDown, 
  CheckCircle, 
  Menu, 
  X, 
  Star, 
  Heart,
  Droplets,
  Zap,
  MapPin,
  ArrowRight,
  Hammer
} from 'lucide-react'

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [navbarScrolled, setNavbarScrolled] = useState(false)
  
  // States for interactive features
  const [shuffleIndex, setShuffleIndex] = useState(0)
  const [typewriterText, setTypewriterText] = useState('')
  const [activeFAQ, setActiveFAQ] = useState(null)
  
  // References for GSAP animations
  const heroRef = useRef(null)
  const featuresRef = useRef(null)
  const philosophyRef = useRef(null)
  const protocolRef = useRef(null)

  // Carousel/Shuffler content for Engeprocessos
  const shufflerCards = [
    {
      title: "Engenharia de Reforma",
      desc: "Análise da estrutura de madeira e substituição de espumas por densidades qualificadas (D28/D33) e cintas elásticas italianas.",
      badge: "Etapa 01 • Estrutura",
      color: "bg-primary/10 border-primary/30 text-primary"
    },
    {
      title: "Higienização Hidro-Vácuo",
      desc: "Extração alemã de alta pressão que remove encardidos profundos, ácaros, bactérias e alérgenos de tecidos e estofados.",
      badge: "Etapa 02 • Higienização",
      color: "bg-coral/10 border-coral/30 text-coral"
    },
    {
      title: "Blindagem de Fibras",
      desc: "Aplicação do protetor NanoShield hidrofóbico não inflamável que envolve o tecido sem alterar sua textura original.",
      badge: "Etapa 03 • Impermeabilização",
      color: "bg-accent/10 border-accent/30 text-emerald-600"
    }
  ]

  // Telemetry Typewriter statements for Engeprocessos
  const typewriterLogs = [
    "> Iniciando inspeção estrutural do estofado...",
    "> Madeiramento de eucalipto certificado: OK.",
    "> Medindo tensão das percintas elásticas...",
    "> Desgaste detectado nas espumas originais. Propondo densidade D33.",
    "> Executando costura e corte técnico de tecido premium...",
    "> Iniciando higienização profunda a vácuo (Tecnologia Alemã)...",
    "> Extração ativa: 99.9% de germes e bactérias neutralizados.",
    "> Aplicando barreira NanoShield hidrofóbica à base de água...",
    "> Processo finalizado com garantia de qualidade Engeprocessos."
  ]

  // Track scrolled navbar state
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setNavbarScrolled(true)
      } else {
        setNavbarScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto shuffler interval
  useEffect(() => {
    const interval = setInterval(() => {
      setShuffleIndex((prev) => (prev + 1) % shufflerCards.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Telemetry Typewriter effect
  useEffect(() => {
    let logIndex = 0
    let charIndex = 0
    let currentLog = ''
    let isDeleting = false
    let typeSpeed = 50

    const type = () => {
      const targetLog = typewriterLogs[logIndex]
      
      if (!isDeleting) {
        currentLog = targetLog.substring(0, charIndex + 1)
        charIndex++
        typeSpeed = 40
        
        if (charIndex === targetLog.length) {
          isDeleting = true
          typeSpeed = 3000 // wait before deleting
        }
      } else {
        currentLog = targetLog.substring(0, charIndex - 1)
        charIndex--
        typeSpeed = 15
        
        if (charIndex === 0) {
          isDeleting = false
          logIndex = (logIndex + 1) % typewriterLogs.length
          typeSpeed = 500 // pause before starting next log
        }
      }
      
      setTypewriterText(currentLog)
      setTimeout(type, typeSpeed)
    }

    const timeout = setTimeout(type, 500)
    return () => clearTimeout(timeout)
  }, [])

  // GSAP Animations
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Hero split animations
      gsap.from('.hero-anim-1', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out'
      })

      // Philosophy SplitText simulation
      gsap.from('.philosophy-text p', {
        scrollTrigger: {
          trigger: '.philosophy-section',
          start: 'top 80%',
          end: 'bottom 60%',
          scrub: 1,
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        ease: 'power3.out'
      })

      // Protocol stacking cards pinning and animation
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          gsap.to(card, {
            scale: 0.88,
            opacity: 0.5,
            filter: 'blur(6px)',
            scrollTrigger: {
              trigger: cards[index + 1],
              start: 'top 75%',
              end: 'top 20%',
              scrub: true,
            }
          })
        }
      })
    })

    return () => ctx.revert()
  }, [])

  // WhatsApp click handler
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá Engeprocessos! Gostaria de agendar um orçamento para reforma/higienização de estofados.")
    window.open(`https://wa.me/5531991674904?text=${message}`, '_blank')
  }

  return (
    <div className="relative min-h-screen bg-bgLight select-none font-sans">
      {/* Visual Noise Overlay */}
      <div className="noise-overlay" />

      {/* Floating Capsule Navbar */}
      <header className="fixed top-6 left-0 right-0 z-50 px-4 md:px-8 max-w-7xl mx-auto">
        <nav className={`w-full mx-auto rounded-full transition-all duration-500 flex items-center justify-between py-3 px-6 md:px-8 ${
          navbarScrolled 
            ? 'bg-secondary/90 text-white shadow-2xl backdrop-blur-xl border border-white/10' 
            : 'bg-white/70 text-secondary border border-secondary/15 backdrop-blur-md'
        }`}>
          {/* Brand Logo */}
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className={`p-2 rounded-full transition-all duration-300 ${navbarScrolled ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
              <Sofa className="w-5 h-5 group-hover:rotate-6 transition-transform" />
            </div>
            <span className="font-extrabold text-xl tracking-tight">
              Enge<span className={navbarScrolled ? 'text-white' : 'text-primary'}>processos</span>
            </span>
          </div>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className={`text-sm font-semibold hover:opacity-80 transition-opacity ${navbarScrolled ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Sobre</a>
            <a href="#diferenciais" className={`text-sm font-semibold hover:opacity-80 transition-opacity ${navbarScrolled ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Diferenciais</a>
            <a href="#protocolo" className={`text-sm font-semibold hover:opacity-80 transition-opacity ${navbarScrolled ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Nosso Processo</a>
            <a href="#pacotes" className={`text-sm font-semibold hover:opacity-80 transition-opacity ${navbarScrolled ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Serviços</a>
            <a href="#faq" className={`text-sm font-semibold hover:opacity-80 transition-opacity ${navbarScrolled ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>FAQ</a>
          </div>

          {/* Call to Action Button */}
          <div className="flex items-center gap-4">
            <button 
              onClick={handleWhatsAppClick}
              className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-accent text-secondary hover:bg-emerald-400 font-bold text-xs uppercase tracking-wider rounded-full shadow-lg hover:shadow-emerald-500/20 magnetic-btn"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              Solicitar Orçamento
            </button>
            
            {/* Mobile Menu Toggler */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-full ${navbarScrolled ? 'hover:bg-white/10 text-white' : 'hover:bg-secondary/10 text-secondary'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-4 right-4 p-6 rounded-3xl bg-secondary text-white shadow-2xl border border-white/10 flex flex-col gap-4 animate-fade-in">
            <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium border-b border-white/5 pb-2">Sobre</a>
            <a href="#diferenciais" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium border-b border-white/5 pb-2">Diferenciais</a>
            <a href="#protocolo" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium border-b border-white/5 pb-2">Nosso Processo</a>
            <a href="#pacotes" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium border-b border-white/5 pb-2">Serviços</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium border-b border-white/5 pb-2">FAQ</a>
            <button 
              onClick={() => { setMobileMenuOpen(false); handleWhatsAppClick(); }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-accent text-secondary font-bold rounded-xl shadow-lg mt-2"
            >
              <Phone className="w-4 h-4 fill-current" />
              Chamar no WhatsApp
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-end justify-start bg-secondary text-white overflow-hidden py-24 md:py-32">
        {/* Background Premium Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1920&auto=format&fit=crop"
            alt="Living room with clean premium blue sofa" 
            className="w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent"></div>
        </div>

        {/* Floating details */}
        <div className="absolute top-1/3 right-10 md:right-24 z-10 hidden lg:block max-w-xs p-6 rounded-2xl glass-effect-dark text-white/95 border border-white/10 animate-pulse">
          <div className="flex items-center gap-2 text-accent mb-2">
            <Sparkles className="w-5 h-5 animate-spin" />
            <span className="text-xs uppercase font-extrabold tracking-wider">Engenharia Sob Medida</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            Há 15 anos transformando e recuperando o design de estofados com equipe qualificada e tecnologia alemã.
          </p>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full">
          <div className="max-w-4xl">
            {/* Value Badge */}
            <div className="hero-anim-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-200">15 Anos de Tradição e Excelência</span>
            </div>

            {/* Massively Contrasting Typography */}
            <h1 className="hero-anim-1 text-5xl md:text-8xl font-black tracking-tight leading-none mb-6">
              ENGENHARIA E REFORMA DE <br />
              <span className="font-drama text-primary text-6xl md:text-9xl font-normal italic tracking-normal block mt-2">
                Estofados.
              </span>
            </h1>

            {/* Subtext */}
            <p className="hero-anim-1 text-lg md:text-xl text-slate-300 font-light max-w-2xl mb-10 leading-relaxed">
              Engeprocessos. Engenharia, fabricação e reforma estrutural de sofás, poltronas e cadeiras. Higienização química termo-vácuo e blindagem com garantia.
            </p>

            {/* Call to Actions */}
            <div className="hero-anim-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button 
                onClick={handleWhatsAppClick}
                className="flex items-center justify-center gap-3 px-8 py-4 bg-accent text-secondary hover:bg-emerald-400 font-extrabold rounded-full shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300 magnetic-btn text-base"
              >
                <Phone className="w-5 h-5 fill-current" />
                Agendar Orçamento Sem Compromisso
              </button>
              <a 
                href="#sobre" 
                className="flex items-center justify-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-full border border-white/10 backdrop-blur-sm transition-colors text-sm"
              >
                Descobrir serviços
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Stats Section */}
      <section className="bg-white border-b border-slate-100 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-4xl md:text-5xl font-black text-primary">15 anos</span>
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Atuando desde 2011</span>
          </div>
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-4xl md:text-5xl font-black text-primary">Domicílio</span>
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Atendimento em Contagem e BH</span>
          </div>
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-4xl md:text-5xl font-black text-primary">Garantia</span>
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Reforma e Impermeabilização</span>
          </div>
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-1 text-primary">
              <span className="text-4xl md:text-5xl font-black">4.7</span>
              <div className="flex items-center text-amber-500 mb-2">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current-half" />
              </div>
            </div>
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">35 Avaliações no Google Maps</span>
          </div>
        </div>
      </section>

      {/* Sobre Nós Section */}
      <section id="sobre" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-accent/5 rounded-full filter blur-2xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left side text contents */}
            <div className="lg:col-span-7">
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary mb-3 block">Estilo & Durabilidade</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-secondary tracking-tight leading-tight mb-6">
                Recuperando o Conforto e a <br />
                Estrutura do seu Estofado
              </h2>
              
              <div className="space-y-6 text-slate-600 font-light leading-relaxed">
                <p>
                  Somos a <strong>Engeprocessos</strong>, uma empresa consolidada no mercado há 15 anos que atua de forma especializada na fabricação, reforma completa e design de estofados, sofás e cadeiras, além de higienização profissional e impermeabilização em Eldorado, Contagem.
                </p>
                <p>
                  Trabalhamos com uma equipe altamente qualificada que entende de engenharia de tapeçaria. Desenvolvemos reformas estruturais robustas utilizando madeiramento de alta resistência, espumas de densidade qualificada e cintas elásticas italianas de alta tensão.
                </p>
                <p>
                  Também realizamos a higienização a vácuo com flotadores biodegradáveis e bactericidas certificados pela ANVISA, eliminando microrganismos de tecidos finos e promovendo proteção integral à saúde da sua família, sem resíduos químicos ou riscos.
                </p>
              </div>

              {/* Differential Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm font-semibold text-secondary">Oficina de Reforma Própria</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm font-semibold text-secondary">Madeira de Alta Durabilidade</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm font-semibold text-secondary">Produtos Hipoalergênicos ANVISA</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm font-semibold text-secondary">Retirada e Transporte Inclusos</span>
                </div>
              </div>
            </div>

            {/* Right side images and callouts */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop" 
                  alt="Reforma profissional e estofamento de sofás" 
                  className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating trust card */}
              <div className="absolute -bottom-8 -left-8 p-6 rounded-2xl bg-white shadow-2xl max-w-[240px] border border-slate-100 hidden sm:block">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-full bg-blue-50 text-primary">
                    <Hammer className="w-6 h-6" />
                  </div>
                  <span className="text-xs uppercase font-extrabold text-secondary tracking-wider">Acabamento</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Tecidos premium como linho, boucle e couro sintético com costura reforçada de alta costura.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="diferenciais" ref={featuresRef} className="py-24 md:py-32 bg-white max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-extrabold tracking-widest text-primary mb-3 block">Diferenciais Técnicos</span>
          <h2 className="text-3xl md:text-5xl font-black text-secondary tracking-tight">
            Nossos Dispositivos de Engenharia e Tecnologia
          </h2>
          <p className="text-slate-500 font-light mt-4">
            Combinamos processos consolidados de carpintaria e tapeçaria a um controle microbiológico profundo em cada estofado.
          </p>
        </div>

        {/* Feature Interactive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1: Diagnostic Shuffler */}
          <div className="p-8 rounded-3rem bg-slate-50 border border-slate-200/60 shadow-sm flex flex-col justify-between relative overflow-hidden lift-hover group">
            <div>
              <span className="text-xs font-mono font-bold text-primary tracking-wider block mb-2">[01] ETAPAS DE CONFORTO</span>
              <h3 className="text-xl font-bold text-secondary mb-4">Tratamento Estrutural</h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed mb-8">
                Toda reforma passa por etapas de diagnóstico e reforço de material. Clique para visualizar o ciclo:
              </p>
              
              {/* Overlapping animated cards */}
              <div className="relative h-44 w-full">
                {shufflerCards.map((card, idx) => {
                  const position = (idx - shuffleIndex + shufflerCards.length) % shufflerCards.length
                  const isTop = position === 0
                  const isMiddle = position === 1
                  const isBottom = position === 2
                  
                  let transformClass = 'translate-y-0 scale-100 opacity-100 z-30'
                  if (isMiddle) transformClass = 'translate-y-4 scale-95 opacity-70 z-20'
                  if (isBottom) transformClass = 'translate-y-8 scale-90 opacity-40 z-10'

                  return (
                    <div 
                      key={idx}
                      onClick={() => setShuffleIndex(idx)}
                      className={`absolute inset-x-0 top-0 p-4 rounded-2xl border transition-all duration-500 cursor-pointer bg-white shadow-md flex flex-col justify-between ${transformClass}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${card.color}`}>
                          {card.badge}
                        </span>
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                      </div>
                      <h4 className="font-bold text-secondary text-sm mt-3">{card.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-tight mt-1 font-light">{card.desc}</p>
                    </div>
                  )
                })}
              </div>
            </div>
            
            <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between">
              <span className="text-xs font-bold text-secondary">Inspeção Detalhada</span>
              <CheckCircle className="w-5 h-5 text-accent" />
            </div>
          </div>

          {/* Card 2: Telemetry Typewriter */}
          <div className="p-8 rounded-3rem bg-secondary text-white flex flex-col justify-between relative overflow-hidden lift-hover group">
            {/* Accent light decoration */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/20 rounded-full filter blur-xl"></div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-primary tracking-wider block">[02] MONITORAÇÃO DE STATUS</span>
                {/* Pulsing online status indicator */}
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">LIVE</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Relatório do Processo</h3>
              <p className="text-slate-300 text-sm font-light leading-relaxed mb-6">
                Monitore o andamento do processo de fabricação e higienização através do nosso log dinâmico de produção:
              </p>
              
              {/* Typewriter text console */}
              <div className="bg-slate-950/80 rounded-2xl p-4 border border-white/5 font-mono text-[11px] text-emerald-400 min-h-[140px] leading-relaxed shadow-inner">
                <div className="flex items-center gap-1.5 border-b border-white/5 pb-2 mb-2 text-slate-500 text-[10px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="ml-2">console@engeprocessos.log</span>
                </div>
                <div>{typewriterText}</div>
                <span className="inline-block w-1.5 h-3 bg-accent ml-0.5 animate-pulse"></span>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-slate-300 text-xs">
              <span>Tecnologia de Confecção de Estruturas</span>
              <Zap className="w-5 h-5 text-accent" />
            </div>
          </div>

          {/* Card 3: Cursor Protocol Scheduler */}
          <div className="p-8 rounded-3rem bg-slate-50 border border-slate-200/60 shadow-sm flex flex-col justify-between relative overflow-hidden lift-hover group">
            <div>
              <span className="text-xs font-mono font-bold text-primary tracking-wider block mb-2">[03] SIMULADOR DE VISITA</span>
              <h3 className="text-xl font-bold text-secondary mb-4">Escolha a Melhor Data</h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed mb-6">
                Nossos técnicos retiram seu estofado ou realizam o serviço com data e horário previamente confirmados:
              </p>
              
              {/* Interactive Calendar Simulation */}
              <div className="relative bg-white rounded-2xl p-4 border border-slate-100 shadow-sm overflow-hidden select-none">
                <div className="flex items-center justify-between mb-3 text-xs font-bold text-secondary">
                  <span>Junho / Julho 2026</span>
                  <div className="flex gap-1">
                    <span className="w-4 h-4 rounded bg-slate-100 flex items-center justify-center text-[8px] cursor-pointer">&lt;</span>
                    <span className="w-4 h-4 rounded bg-slate-100 flex items-center justify-center text-[8px] cursor-pointer">&gt;</span>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-[9px] text-center font-bold text-slate-400 mb-1">
                  <span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span><span>D</span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-[10px] text-center text-slate-700 relative">
                  {[...Array(28)].map((_, i) => {
                    const dayNum = i + 1
                    const isSelected = dayNum === 12
                    return (
                      <div 
                        key={i} 
                        className={`py-1.5 rounded-lg transition-all duration-300 ${
                          isSelected 
                            ? 'bg-primary text-white font-black shadow-lg shadow-blue-500/20' 
                            : 'bg-slate-50 hover:bg-slate-100'
                        }`}
                      >
                        {dayNum}
                      </div>
                    )
                  })}
                  
                  {/* Automated Simulated SVG Cursor */}
                  <svg 
                    className="absolute w-5 h-5 text-primary animate-cursor-move pointer-events-none drop-shadow-md z-40" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                  >
                    <path d="M4.5 3v15.3l3.8-3.8 2.6 6.1 2.3-1-2.6-6.1h6.2L4.5 3z" />
                  </svg>
                </div>
                
                {/* Save CTA */}
                <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[9px] text-slate-400 font-mono">Agendamento Flexível</span>
                  <button className="px-3 py-1 bg-secondary text-white text-[9px] font-bold rounded-full">Salvar Horário</button>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
              <span className="font-bold text-secondary">Atendimento no Eldorado</span>
              <Calendar className="w-5 h-5 text-primary" />
            </div>
          </div>

        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy-section py-24 md:py-36 bg-secondary text-white relative overflow-hidden">
        {/* Parallax texture background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop" 
            alt="Linho e costura textura" 
            className="w-full h-full object-cover opacity-10 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 philosophy-text">
          <div className="max-w-4xl">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary mb-4 block">Nossa Filosofia</span>
            
            <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed mb-6">
              A maioria das empresas do mercado foca em: reformas rápidas com madeiras frágeis, grampos expostos e espumas sem densidade adequada que afundam em poucos meses de uso.
            </p>
            
            <p className="text-3xl md:text-6xl font-black tracking-tight leading-tight">
              Nós focamos em: <br />
              <span className="font-drama text-primary text-4xl md:text-7xl font-normal italic tracking-normal block mt-2">
                Engenharia estrutural de estofados com madeiras tratadas, costura premium reforçada e higienização profunda certificada pela ANVISA.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Protocol Section */}
      <section id="protocolo" ref={protocolRef} className="bg-slate-50 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-end">
            <div className="lg:col-span-8">
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary mb-3 block">Protocolo Engeprocessos</span>
              <h2 className="text-3xl md:text-5xl font-black text-secondary tracking-tight">
                Os 3 Passos da Nossa Metodologia
              </h2>
            </div>
            <div className="lg:col-span-4 text-slate-500 font-light text-sm lg:pb-2">
              Desenvolvemos uma engenharia de serviço completa que abrange a reforma de base, a lavagem de higienização e a impermeabilização polimérica.
            </div>
          </div>

          {/* Sticky Stacking Cards Container */}
          <div className="space-y-24 md:space-y-32">
            
            {/* Card 01 */}
            <div className="protocol-card sticky top-24 bg-white rounded-3rem border border-slate-200/60 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-12 min-h-[400px]">
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-sm font-bold text-primary py-1 px-3 bg-primary/10 rounded-full">Passo 01</span>
                  <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Engenharia e Estruturação</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-secondary mb-4">
                  Desmontagem Técnica & Reconstrução do Madeiramento
                </h3>
                <p className="text-slate-600 font-light leading-relaxed mb-6">
                  Retiramos todo o revestimento antigo para reforçar a estrutura interna com eucalipto tratado e cintas elásticas italianas. Em seguida, as espumas antigas são substituídas por espumas homologadas D28/D33.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">Eucalipto Tratado</span>
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">Espumas de Qualidade</span>
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">Cintas Elásticas</span>
                </div>
              </div>
              
              {/* SVG Animation 01 - Rotating Concentric Circles */}
              <div className="shrink-0 flex items-center justify-center p-8 bg-slate-50 rounded-2xl border border-slate-100">
                <svg className="w-48 h-48 text-primary opacity-80" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="6 4" className="animate-[spin_25s_linear_infinite]" />
                  <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="3" fill="none" className="animate-[spin_12s_linear_infinite_reverse]" strokeDasharray="12 6" />
                  <circle cx="50" cy="50" r="18" stroke="currentColor" strokeWidth="2" fill="none" />
                  <circle cx="50" cy="50" r="5" fill="currentColor" className="animate-pulse" />
                </svg>
              </div>
            </div>

            {/* Card 02 */}
            <div className="protocol-card sticky top-28 bg-white rounded-3rem border border-slate-200/60 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-12 min-h-[400px]">
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-sm font-bold text-coral py-1 px-3 bg-coral/10 rounded-full">Passo 02</span>
                  <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Higienização e Antibactericida</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-secondary mb-4">
                  Extração Hidro-Vácuo Profunda de Microrganismos
                </h3>
                <p className="text-slate-600 font-light leading-relaxed mb-6">
                  Aplicação de flotadores ecológicos ANVISA com potente extração termo-vácuo a domicílio. Retira a poeira profunda, elimina ácaros, fungos, manchas persistentes e neutraliza de forma definitiva odores corporais e de pets.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">Flotadores ANVISA</span>
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">Extração a Vácuo</span>
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">Ação Hipoalergênica</span>
                </div>
              </div>
              
              {/* SVG Animation 02 - Laser Scan Grid */}
              <div className="shrink-0 flex items-center justify-center p-8 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="relative w-48 h-48 border border-primary/20 overflow-hidden bg-primary/5 rounded-2xl">
                  <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-30">
                    {[...Array(36)].map((_, i) => (
                      <div key={i} className="border-[0.5px] border-primary/40"></div>
                    ))}
                  </div>
                  {/* Glowing Laser Line */}
                  <div className="absolute left-0 w-full h-[3px] bg-primary shadow-[0_0_12px_#1A73E8] animate-scan"></div>
                </div>
              </div>
            </div>

            {/* Card 03 */}
            <div className="protocol-card sticky top-32 bg-white rounded-3rem border border-slate-200/60 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-12 min-h-[400px]">
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-sm font-bold text-emerald-600 py-1 px-3 bg-emerald-50 rounded-full">Passo 03</span>
                  <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Blindagem NanoShield</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-secondary mb-4">
                  Impermeabilização Estrutural contra Líquidos
                </h3>
                <p className="text-slate-600 font-light leading-relaxed mb-6">
                  Pulverização da barreira hidrofóbica NanoShield sobre as fibras do tecido. Evita a penetração de líquidos comuns (café, refrigerante, vinho, água, urina de animais) e protege contra o desgaste e desbotamento causados por raios UV.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">1 Ano de Garantia</span>
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">Proteção Solar UV</span>
                  <span className="px-3.5 py-1.5 bg-slate-100 text-secondary text-xs rounded-full font-semibold">100% Não Inflamável</span>
                </div>
              </div>
              
              {/* SVG Animation 03 - Pulsing EKG Waveform */}
              <div className="shrink-0 flex items-center justify-center p-8 bg-slate-50 rounded-2xl border border-slate-100">
                <svg className="w-48 h-48 text-emerald-500 opacity-80" viewBox="0 0 200 100">
                  <path 
                    d="M10,50 L50,50 L65,15 L75,85 L85,40 L95,60 L105,50 L140,50 L155,50 L190,50" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="animate-wave"
                  />
                  <path 
                    d="M10,50 L50,50 L65,15 L75,85 L85,40 L95,60 L105,50 L140,50 L155,50 L190,50" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1" 
                    className="opacity-30"
                  />
                </svg>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="pacotes" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary mb-3 block">Nossos Serviços</span>
            <h2 className="text-3xl md:text-5xl font-black text-secondary tracking-tight">
              Especialidades de Tapeçaria e Higienização
            </h2>
            <p className="text-slate-500 font-light mt-4">
              Oferecemos orçamentos personalizados de acordo com o tamanho, material e tipo de tecido do seu estofado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            
            {/* Serviço 01 */}
            <div className="p-8 rounded-3rem border border-slate-200/80 bg-white flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300">
              <div>
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block mb-2">Reforma Estrutural</span>
                <h3 className="text-xl font-bold text-secondary mb-4">Reforma & Estofamento</h3>
                <p className="text-slate-500 text-sm font-light leading-relaxed mb-6">
                  Troca completa de tecidos, costuras, espumas e cintas elásticas. Oferecemos tecidos finos como linho, boucle e couro sintético.
                </p>
                <ul className="space-y-3.5 mb-8 text-xs font-semibold text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Tecidos de alta costura</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Substituição de percintas e madeiras</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Ajuste de molas e enchimentos</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Retirada e transporte inclusos</li>
                </ul>
              </div>
              <div>
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full py-3 bg-secondary text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-primary transition-colors text-center"
                >
                  Fazer Orçamento de Reforma
                </button>
              </div>
            </div>

            {/* Serviço 02 - Destaque */}
            <div className="p-8 rounded-3rem bg-primary text-white flex flex-col justify-between shadow-2xl relative -translate-y-2 border-2 border-accent">
              <div className="absolute top-4 right-6 bg-accent text-secondary text-[9px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                Mais Solicitado
              </div>
              <div>
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-300 block mb-2">Higienização Profunda</span>
                <h3 className="text-xl font-bold text-white mb-4">Limpeza e Antibactericida</h3>
                <p className="text-slate-200 text-sm font-light leading-relaxed mb-6">
                  Lavagem a domicílio por sistema termo-vácuo de alta potência. Elimina 99.9% de ácaros, fungos, alérgenos e maus odores do tecido.
                </p>
                <ul className="space-y-3.5 mb-8 text-xs font-semibold text-slate-100">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-accent" /> Flotadores biodegradáveis ANVISA</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-accent" /> Secagem rápida otimizada</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-accent" /> Tratamento antiodor profundo</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-accent" /> 7 dias de garantia total de lavagem</li>
                </ul>
              </div>
              <div>
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full py-3.5 bg-accent text-secondary font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-emerald-400 transition-colors shadow-lg hover:shadow-emerald-500/20 text-center"
                >
                  Solicitar Higienização
                </button>
              </div>
            </div>

            {/* Serviço 03 */}
            <div className="p-8 rounded-3rem border border-slate-200/80 bg-white flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300">
              <div>
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block mb-2">Proteção Avançada</span>
                <h3 className="text-xl font-bold text-secondary mb-4">Impermeabilização</h3>
                <p className="text-slate-500 text-sm font-light leading-relaxed mb-6">
                  Aplicação da barreira hidrofóbica NanoShield. Bloqueia a penetração de líquidos comuns e protege contra raios solares.
                </p>
                <ul className="space-y-3.5 mb-8 text-xs font-semibold text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> 1 Ano de Garantia por escrito</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Sem alteração de textura ou cor</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Produto à base de água (não inflamável)</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Proteção UV e antipoeira</li>
                </ul>
              </div>
              <div>
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full py-3 bg-secondary text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-primary transition-colors text-center"
                >
                  Solicitar Impermeabilização
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary mb-3 block">Dúvidas Frequentes</span>
            <h2 className="text-3xl md:text-5xl font-black text-secondary tracking-tight">
              Perguntas Frequentes
            </h2>
            <p className="text-slate-500 font-light mt-4">
              Confira as respostas para as principais dúvidas sobre reforma estrutural, lavagem e impermeabilização.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            
            {/* FAQ 1 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300">
              <button 
                onClick={() => setActiveFAQ(activeFAQ === 0 ? null : 0)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-secondary text-sm md:text-base"
              >
                <span>Como funciona o processo de reforma de estofados? Vocês retiram o sofá?</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${activeFAQ === 0 ? 'rotate-180' : ''}`} />
              </button>
              {activeFAQ === 0 && (
                <div className="px-6 pb-6 text-xs md:text-sm text-slate-500 font-light leading-relaxed border-t border-slate-100 pt-4">
                  Sim, nossos técnicos avaliam as dimensões e o material do sofá diretamente em domicílio ou através de fotos de detalhe por WhatsApp. Realizamos a retirada e transporte seguro em caminhão próprio para a nossa oficina em Eldorado, Contagem. O prazo médio de conclusão e entrega da reforma estrutural varia de 10 a 15 dias úteis.
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300">
              <button 
                onClick={() => setActiveFAQ(activeFAQ === 1 ? null : 1)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-secondary text-sm md:text-base"
              >
                <span>Qual o prazo de secagem após a higienização de tecidos?</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${activeFAQ === 1 ? 'rotate-180' : ''}`} />
              </button>
              {activeFAQ === 1 && (
                <div className="px-6 pb-6 text-xs md:text-sm text-slate-500 font-light leading-relaxed border-t border-slate-100 pt-4">
                  Geralmente o estofado fica completamente seco entre 4 a 12 horas após a lavagem, variando conforme a ventilação natural do local e tipo de tecido. Nossos técnicos utilizam extratoras termo-vácuo alemãs de alto rendimento que aspiram quase 95% do líquido residual, reduzindo drasticamente o tempo necessário para voltar a usá-lo.
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300">
              <button 
                onClick={() => setActiveFAQ(activeFAQ === 2 ? null : 2)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-secondary text-sm md:text-base"
              >
                <span>Os produtos químicos oferecem perigo a bebês ou animais de estimação?</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${activeFAQ === 2 ? 'rotate-180' : ''}`} />
              </button>
              {activeFAQ === 2 && (
                <div className="px-6 pb-6 text-xs md:text-sm text-slate-500 font-light leading-relaxed border-t border-slate-100 pt-4">
                  De forma alguma. Todos os produtos utilizados em nossa lavagem e higienização profunda são flotadores bactericidas biodegradáveis e hipoalergênicos registrados na ANVISA. Eles não deixam cheiros fortes ou resíduos tóxicos, sendo completamente seguros para bebês, idosos e animais de estimação.
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300">
              <button 
                onClick={() => setActiveFAQ(activeFAQ === 3 ? null : 3)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-secondary text-sm md:text-base"
              >
                <span>A Engeprocessos atende em quais locais?</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${activeFAQ === 3 ? 'rotate-180' : ''}`} />
              </button>
              {activeFAQ === 3 && (
                <div className="px-6 pb-6 text-xs md:text-sm text-slate-500 font-light leading-relaxed border-t border-slate-100 pt-4">
                  Atendemos diretamente em residências, condomínios e estabelecimentos comerciais localizados em Contagem (com destaque para o bairro Eldorado e proximidades), Belo Horizonte e toda a Região Metropolitana (DDD 31). Levamos todo o maquinário e técnicos capacitados até você.
                </div>
              )}
            </div>

          </div>

          <div className="text-center mt-12">
            <p className="text-slate-500 text-xs mb-4">Tem outra dúvida ou deseja um orçamento por foto?</p>
            <button 
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-secondary hover:bg-emerald-400 font-bold rounded-full shadow-lg text-xs uppercase tracking-wider"
            >
              <Phone className="w-4 h-4 fill-current" />
              Falar com Nosso Técnico
            </button>
          </div>

        </div>
      </section>

      {/* Sticky WhatsApp Contact Button on Bottom Right */}
      <div className="fixed bottom-6 right-6 z-40">
        <button 
          onClick={handleWhatsAppClick}
          className="flex items-center justify-center p-4 bg-accent text-secondary hover:bg-emerald-400 rounded-full shadow-2xl hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-110 relative group"
        >
          <Phone className="w-7 h-7 fill-current" />
          <span className="absolute right-16 bg-secondary text-white text-[10px] font-bold py-1 px-3.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap border border-white/10">
            Orçamento Grátis via WhatsApp
          </span>
        </button>
      </div>

      {/* Footer Section */}
      <footer className="bg-secondary text-white rounded-t-4rem pt-20 pb-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
            
            {/* Column 1: Info and Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-full bg-primary text-white">
                  <Sofa className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-xl tracking-tight">
                  Enge<span className="text-primary">processos</span>
                </span>
              </div>
              <p className="text-slate-400 font-light text-xs md:text-sm leading-relaxed max-w-sm mb-6">
                Referência em engenharia de estofamento, fabricação própria, reformas estruturais complexas, higienização profissional e blindagem NanoShield em Contagem e região metropolitana.
              </p>
              
              {/* OS Status Indicator */}
              <div className="inline-flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5 font-mono text-[10px] text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
                <span>STATUS: OPERACIONAL (DDD 31)</span>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="md:col-span-3">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-300 mb-4">Navegação</h4>
              <ul className="space-y-3 text-xs text-slate-400">
                <li><a href="#sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a></li>
                <li><a href="#protocolo" className="hover:text-white transition-colors">Nosso Protocolo</a></li>
                <li><a href="#pacotes" className="hover:text-white transition-colors">Nossos Serviços</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">Perguntas Frequentes</a></li>
              </ul>
            </div>

            {/* Column 3: Contact details */}
            <div className="md:col-span-4">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-300 mb-4">Contato & Localização</h4>
              <ul className="space-y-3 text-xs text-slate-400">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-accent fill-current" />
                  <span>(31) 99167-4904 (WhatsApp)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-accent animate-pulse" />
                  <span className="leading-tight">Rua José Barra do Nascimento, 459, Eldorado, Contagem - MG</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-accent" />
                  <span className="leading-tight">Segunda a Sexta • 08:00 às 21:00<br />Sábado e Domingo • 09:00 às 18:00</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Legal / Copyright details */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 font-mono">
            <span>© {new Date().getFullYear()} Engeprocessos Estofados. Todos os direitos reservados.</span>
            <div className="flex gap-4">
              <span>Espaço Seguro e Inclusivo</span>
              <span>•</span>
              <a href="#" className="hover:underline">Políticas de Privacidade</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  )
}
