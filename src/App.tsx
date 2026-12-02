import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroDroneSection } from './components/HeroDroneSection';
import { BrandIntroSection } from './components/BrandIntroSection';
import { LandShowcaseSection } from './components/LandShowcaseSection';
import { ConnectivitySection } from './components/ConnectivitySection';
import { GallerySection } from './components/GallerySection';
import { WhyGokarnaSection } from './components/WhyGokarnaSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedInterest, setSelectedInterest] = useState<string>('');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EA] text-[#123D2C]">
      <Navbar />
      <main className="flex-1">
        <HeroDroneSection />
        <BrandIntroSection />
        <LandShowcaseSection onEnquireParcel={(title) => setSelectedInterest(title)} />
        <ConnectivitySection />
        <GallerySection />
        <WhyGokarnaSection />
        <EnquirySection preselectedInterest={selectedInterest} />
      </main>
      <Footer />
    </div>
  );
}

export default App;

