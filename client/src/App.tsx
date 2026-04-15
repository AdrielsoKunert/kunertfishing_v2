/**
 * App.tsx - Kunert Fishing v2
 * Componente principal que integra todas las secciones
 * Estructura: Header + Secciones + Footer
 */

import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Inicio from '@/pages/Inicio';
import Iscas from '@/pages/Iscas';
import Torneos from '@/pages/Torneos';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  const [activeSection, setActiveSection] = useState<'inicio' | 'iscas' | 'torneos'>('inicio');

  const handleNavigate = (section: 'inicio' | 'iscas' | 'torneos') => {
    setActiveSection(section);
    // Scroll to section
    const sectionEl = document.getElementById(`section-${section}`);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <div className="min-h-screen flex flex-col">
            {/* HEADER */}
            <Header activeSection={activeSection} onNavigate={handleNavigate} />

            {/* MAIN CONTENT */}
            <main className="flex-1">
              <Inicio />
              <Iscas />
              <Torneos />
            </main>

            {/* FOOTER */}
            <Footer />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
