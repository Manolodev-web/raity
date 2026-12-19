import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarketReferenceBoard } from './components/MarketReferenceBoard';
import { CatalogSection } from './components/CatalogSection';
import { ValuationAndSettlement } from './components/ValuationAndSettlement';
import { RfqModal } from './components/RfqModal';
import { Footer } from './components/Footer';
import type { ProductLot } from './data/marketplaceData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'buyer' | 'supplier'>('buyer');
  const [selectedLot, setSelectedLot] = useState<ProductLot | null>(null);

  const handleOpenRfq = (mode: 'buyer' | 'supplier') => {
    setSelectedLot(null);
    setModalMode(mode);
    setModalOpen(true);
  };

  const handleSelectLotForRfq = (lot: ProductLot) => {
    setSelectedLot(lot);
    setModalMode('buyer');
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-raity-bg text-raity-teal">
      <Navbar onOpenRfq={handleOpenRfq} />
      <main>
        <Hero onOpenRfq={handleOpenRfq} />
        <MarketReferenceBoard />
        <CatalogSection onSelectLotForRfq={handleSelectLotForRfq} />
        <ValuationAndSettlement onOpenRfq={handleOpenRfq} />
      </main>
      <Footer />
      <RfqModal
        isOpen={modalOpen}
        mode={modalMode}
        selectedLot={selectedLot}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
