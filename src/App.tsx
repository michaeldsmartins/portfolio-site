import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ChevronRight, Code2, Smartphone, Monitor, ExternalLink } from 'lucide-react';
import { projects } from './data';
import type { Project } from './data';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const filteredProjects = activeTab === 'Todos'
    ? projects
    : projects.filter(p => {
      if (activeTab === 'Mobile') return p.type === 'Mobile';
      if (activeTab === 'Web') return p.type === 'Web'; // Kept for safety, though projects might now be Full Stack
      if (activeTab === 'IA/CV') return p.type === 'IA/CV';
      if (activeTab === 'Full Stack') return p.type === 'Full Stack';
      return true;
    });

  return (
    <div className="min-h-screen bg-background-light text-slate-800 font-sans selection:bg-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="font-bold text-xl text-primary tracking-tight">Michael David</div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Sobre', 'Projetos', 'Habilidades', 'Contato'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ""))}
                  className="text-slate-600 hover:text-accent font-medium transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-4 space-y-2">
                {['Sobre', 'Projetos', 'Habilidades', 'Contato'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollTo(item.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ""))}
                    className="block w-full text-left px-3 py-3 text-slate-600 hover:bg-slate-50 hover:text-accent rounded-md font-medium"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="sobre" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[90vh] flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block px-3 py-1 mb-4 text-sm font-semibold tracking-wider text-accent uppercase bg-blue-50 rounded-full">
            Engenheiro Full Stack
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6 leading-tight">
            Construindo soluções <br className="hidden md:block" />
            <span className="text-slate-400">digitais robustas.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
            Especialista em criar aplicativos móveis de alta performance, plataformas web corporativas e integração de sistemas de inteligência artificial para resolver problemas reais.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => scrollTo('projetos')}
              className="px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-blue-900/10"
            >
              Ver Projetos
            </button>
            <button
              onClick={() => scrollTo('contato')}
              className="px-8 py-3 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-white hover:border-accent hover:text-accent transition-all bg-white"
            >
              Fale Comigo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="habilidades" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {/* Skill Card 1 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-accent mb-4">
                <Code2 size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Full Stack Web</h3>
              <p className="text-slate-600 mb-4">Experiência em frameworks modernos e sistemas escaláveis de backend.</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> React / Vite / Next.js</li>
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> Angular 15+</li>
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> PHP / Node.js</li>
              </ul>
            </div>

            {/* Skill Card 2 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-accent mb-4">
                <Smartphone size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Desenvolvimento Mobile</h3>
              <p className="text-slate-600 mb-4">Construção de apps multiplataforma e nativos para Android.</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> Ionic / Capacitor</li>
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> Android Nativo (Kotlin)</li>
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> React Native</li>
              </ul>
            </div>

            {/* Skill Card 3 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-accent mb-4">
                <Monitor size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">IA & Sistemas</h3>
              <p className="text-slate-600 mb-4">Integração de sistemas inteligentes e processamento em tempo real.</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> Python / OpenCV / YOLO</li>
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> MediaPipe AI</li>
                <li className="flex items-center"><div className="w-2 h-2 rounded-full bg-accent mr-3" /> Streaming WebRTC</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projetos" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-3">Trabalhos Selecionados</h2>
            <p className="text-slate-600 max-w-lg">Uma coleção de projetos demonstrando versatilidade em diferentes domínios da engenharia de software.</p>
          </div>

          <div className="mt-6 md:mt-0 flex gap-2 overflow-x-auto pb-2">
            {/* Added Full Stack tab, kept Web for compatibility but prioritized Full Stack */}
            {['Todos', 'Mobile', 'Full Stack', 'IA/CV'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${activeTab === tab
                  ? 'bg-primary text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-accent hover:text-accent'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-accent/30 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col h-full cursor-pointer"
              >
                <div className="p-8 flex-1 flex flex-col">
                  <div className="mb-4">
                    <span className="text-xs font-bold text-accent uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-6 line-clamp-3 md:line-clamp-none">
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2 py-1 bg-slate-50 text-slate-500 text-xs font-medium rounded border border-slate-100">
                          {t}
                        </span>
                      ))}
                    </div>

                    <button className="flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                      Ver Detalhes <ChevronRight size={16} className="ml-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto para iniciar um projeto?</h2>
          <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
            Desenvolvendo soluções estratégicas com excelência técnica. Vamos conversar sobre como impulsionar seu próximo grande projeto.
          </p>

          <div className="flex justify-center gap-6">
            <a href="mailto:michael.silvamrtins@gmail.com" className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm">
              <Mail size={24} />
            </a>
            <a href="https://github.com/michaeldsmartins" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/michael-david-276aa5330/" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm">
              <Linkedin size={24} />
            </a>
            <a href="https://wa.me/5521985900404" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-6 h-6"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
            </a>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 text-slate-400 text-sm">
            © {new Date().getFullYear()}. Todos os direitos reservados. Construído com React & Tailwind.
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl z-10"
            >
              <div className="sticky top-0 right-0 p-4 flex justify-end bg-white/50 backdrop-blur-sm z-20">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="px-8 pb-8">
                <div className="mb-6">
                  <span className="text-xs font-bold text-accent uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">
                    {selectedProject.type}
                  </span>
                  <h2 className="text-3xl font-bold text-primary mt-3 mb-2">{selectedProject.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  <div className="md:col-span-2">
                    <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Minha Contribuição</h3>
                    <ul className="space-y-3">
                      {selectedProject.details.map((detail, index) => (
                        <li key={index} className="flex items-start text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3 mt-2 flex-shrink-0" />
                          <span className="text-sm leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Papel</h3>
                      <p className="text-slate-600 text-sm">{selectedProject.role}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Tech Stack</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((t) => (
                          <span key={t} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      {selectedProject.link && (
                        <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="flex items-center text-accent hover:text-blue-700 font-medium mb-3">
                          <ExternalLink size={16} className="mr-2" /> Ver Projeto
                        </a>
                      )}
                      {selectedProject.github && (
                        <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex items-center text-slate-600 hover:text-primary font-medium">
                          <Github size={16} className="mr-2" /> Código Fonte
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
