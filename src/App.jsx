import { useRef } from 'react';
import './index.css';
import HeroSection from './components/HeroSection';
import ExplorerSection from './components/ExplorerSection';
import CelebrationSection from './components/CelebrationSection';
import EndingSection from './components/EndingSection';

function App() {
  const explorerRef = useRef(null);

  const scrollToNext = () => {
    explorerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <HeroSection onScrollNext={scrollToNext} />
      
      <ExplorerSection innerRef={explorerRef} />
      
      <CelebrationSection />

      <EndingSection />
    </div>
  );
}

export default App;
