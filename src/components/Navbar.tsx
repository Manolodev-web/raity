import { ShieldCheck, Globe, ArrowUpRight } from 'lucide-react';
import { RaityLogo } from './RaityLogo';

interface NavbarProps {
  onOpenRfq: (mode: 'buyer' | 'supplier') => void;
}

export function Navbar({ onOpenRfq }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-raity-border bg-white/95 backdrop-blur-md">
      {/* Institutional Utility Strip */}
      <div className="bg-raity-teal text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium tracking-wide text-raity-gold">
              <ShieldCheck className="h-3.5 w-3.5" />
              MERCADO B2B VERIFICADO · BOLIVIA
            </span>
            <span className="hidden text-white/30 sm:inline">|</span>
            <span className="hidden text-white/80 sm:inline">
              Estándares: SENASAG · USDA/EU Organic · EUDR Trazabilidad · ISO 22000
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono-num text-[11px] text-white/90">
            <span>
              LIQUIDACIÓN: <strong className="text-raity-gold">USD / EUR / CHF</strong>
            </span>
            <span className="text-white/30">|</span>
            <span className="inline-flex items-center gap-1">
              <Globe className="h-3 w-3 text-raity-olive" />
              CORREDOR FOB ARICA / MATARANI
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex shrink-0 items-center transition-opacity hover:opacity-90">
          <RaityLogo variant="light" />
        </a>

        <nav className="hidden items-center gap-5 text-sm font-medium text-raity-teal/85 lg:flex xl:gap-7">
          <a href="#precios" className="whitespace-nowrap transition-colors hover:text-raity-forest">
            Precios de Referencia
          </a>
          <a href="#catalogo" className="whitespace-nowrap transition-colors hover:text-raity-forest">
            Catálogo de Lotes
          </a>
          <a href="#valoracion" className="whitespace-nowrap transition-colors hover:text-raity-forest">
            Valoración Técnica
          </a>
          <a href="#liquidacion" className="whitespace-nowrap transition-colors hover:text-raity-forest">
            Red &amp; Escrow
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenRfq('supplier')}
            className="hidden whitespace-nowrap rounded-md border border-raity-teal/25 px-3.5 py-2 text-xs font-semibold text-raity-teal transition-colors hover:border-raity-teal hover:bg-raity-bg sm:inline-flex"
          >
            Publicar Lote
          </button>
          <button
            type="button"
            onClick={() => onOpenRfq('buyer')}
            className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-md bg-raity-forest px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-raity-teal"
          >
            Solicitar Acceso B2B
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
