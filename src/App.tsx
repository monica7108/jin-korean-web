import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemAndMethod from './components/ProblemAndMethod';
import CurriculumSection from './components/CurriculumSection';
import DiagnosticFunnel from './components/DiagnosticFunnel';
import ProofAndFaq from './components/ProofAndFaq';
import ConsultationForm from './components/ConsultationForm';
import Footer from './components/Footer';
import type { DiagnosticResult } from './data/funnelData';

export default function App() {
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const [selectedTrackLabel, setSelectedTrackLabel] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyDiagnosticResult = (result: DiagnosticResult) => {
    setDiagnosticResult(result);
    scrollToSection('reserve');
  };

  const handleSelectTrackForConsult = (trackTitle: string) => {
    setSelectedTrackLabel(trackTitle);
    scrollToSection('reserve');
  };

  return (
    <div className="min-h-screen bg-brand-paper text-brand-ink">
      <Navbar onNavigateReserve={() => scrollToSection('reserve')} />

      <main>
        <HeroSection
          onStartDiagnostic={() => scrollToSection('diagnostic')}
          onNavigateReserve={() => scrollToSection('reserve')}
        />
        <ProblemAndMethod />
        <CurriculumSection onSelectTrackForConsult={handleSelectTrackForConsult} />
        <DiagnosticFunnel onApplyResult={handleApplyDiagnosticResult} />
        <ProofAndFaq />
        <ConsultationForm
          diagnosticResult={diagnosticResult}
          selectedTrackLabel={selectedTrackLabel}
        />
      </main>

      <Footer
        onStartDiagnostic={() => scrollToSection('diagnostic')}
        onNavigateReserve={() => scrollToSection('reserve')}
      />
    </div>
  );
}
