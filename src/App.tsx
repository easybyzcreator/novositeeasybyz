/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageView } from './types';
import { HeaderNav } from './components/HeaderNav';
import { HeroCarousel } from './components/HeroCarousel';
import { SobrePreviewSection } from './components/SobrePreviewSection';
import { SobrePage } from './components/SobrePage';
import { ProdutosPreviewSection } from './components/ProdutosPreviewSection';
import { ProdutosPage } from './components/ProdutosPage';
import { DiferenciaisSection } from './components/DiferenciaisSection';
import { GaleriaSection } from './components/GaleriaSection';
import { AvaliacoesSection } from './components/AvaliacoesSection';
import { Footer } from './components/Footer';
import { OrcamentoPage } from './components/OrcamentoPage';
import { OndeAtendemosPage } from './components/OndeAtendemosPage';
import { NossosProdutosPage } from './components/NossosProdutosPage';
import { BrandPrintPage } from './components/BrandPrintPage';
import { ContatoPage } from './components/ContatoPage';
import { AdminQrCodePage } from './components/AdminQrCodePage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [targetProductId, setTargetProductId] = useState<string | null>(null);
  const [preselectedQuoteContext, setPreselectedQuoteContext] = useState<string | null>(null);

  // Detect and handle hidden #/admin route via hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#/admin' || hash === '#admin') {
        setCurrentPage('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '' || hash === '#' || hash === '#/') {
        setCurrentPage((prev) => (prev === 'admin' ? 'home' : prev));
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageView, contextOrProductId?: string) => {
    if (page !== 'admin' && window.location.hash.includes('admin')) {
      window.history.replaceState(null, '', window.location.pathname);
    }

    if (page === 'parceiro') {
      setPreselectedQuoteContext(contextOrProductId || null);
      setCurrentPage('parceiro');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setPreselectedQuoteContext(null);
    setCurrentPage(page);

    if (page === 'produtos' && contextOrProductId) {
      setTargetProductId(contextOrProductId);
      setTimeout(() => {
        document.getElementById(`produto-${contextOrProductId}`)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExitAdmin = () => {
    window.location.hash = '';
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If on hidden admin route (#/admin)
  if (currentPage === 'admin') {
    return <AdminQrCodePage onBackToHome={handleExitAdmin} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-900 text-stone-100 font-sans selection:bg-amber-400 selection:text-amber-950">
      
      {/* Top Navigation Header (Zero mention or link to #/admin) */}
      <HeaderNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Content Router */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <>
            {/* Header Slides 1-4 with auto-play and vertical side dots */}
            <HeroCarousel onNavigate={handleNavigate} />

            {/* Image 5: Sobre preview */}
            <SobrePreviewSection onNavigate={handleNavigate} />

            {/* Image 7: Soluções preview */}
            <ProdutosPreviewSection onNavigate={handleNavigate} />

            {/* Image 9: Diferenciais */}
            <DiferenciaisSection />

            {/* Galeria de Fotos */}
            <GaleriaSection />

            {/* Avaliações de Clientes no Google */}
            <AvaliacoesSection />
          </>
        )}

        {currentPage === 'sobre' && (
          <SobrePage onNavigate={handleNavigate} />
        )}

        {currentPage === 'produtos' && (
          <ProdutosPage onNavigate={handleNavigate} targetProductId={targetProductId} />
        )}

        {currentPage === 'nossos-produtos' && (
          <NossosProdutosPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'brand-print' && (
          <BrandPrintPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'parceiro' && (
          <OrcamentoPage
            onNavigate={handleNavigate}
            preselectedContext={preselectedQuoteContext}
          />
        )}

        {currentPage === 'onde-encontrar' && (
          <OndeAtendemosPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'contato' && (
          <ContatoPage onNavigate={handleNavigate} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
      />

    </div>
  );
}

