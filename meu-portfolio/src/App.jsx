import { useState } from 'react' 
import Header from './components/Header'
import Hero from './components/Hero'
import SobreMim from './components/SobreMim'
import Projetos from './components/Projetos'
import Contato from './components/Contato'
import { LanguageProvider } from './context/LanguageContext'

function AppContent() {
  const [activeSection, setActiveSection] = useState('home');

  const navigateToSection = (section) => {
    setActiveSection(section);
    window.setTimeout(() => window.scrollTo(0, 0), 50);
  };

  return (
    <div>
      <Header activeSection={activeSection} setSection={navigateToSection} />

      <main className='main-content' key={activeSection}>
        {(() => {
          switch(activeSection) {
            case 'home':
              return <Hero onNavigate={navigateToSection} />;
            case 'about':
              return <SobreMim images={['/assets/585848d2-3831-401f-9808-1ca15dd10400.jpeg', '/assets/carrosselPessoal/foto2.jpeg', '/assets/carrosselPessoal/foto1.png']}/>;
            case 'projects':
              return <Projetos />; 
            case 'contact':
              return <Contato />; 
            default:
              return <Hero />;
          }
        })()}
      </main>
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App