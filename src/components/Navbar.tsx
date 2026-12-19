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
              Estandares: SENASAG · USDA/EU Organic · EUDR Trazabilidad · ISO 22000
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono-num text-[11px] text-white/90">
            <span>
              LIQUIDACION: <strong className="text-raity-gold">USD / EUR / CHF</strong>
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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center transition-opacity hover:opacity-90">
          <RaityLogo variant="light" />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-raity-teal/85 md:flex">
          <a href="#precios" className="transition-colors hover:text-raity-forest">
            Precios de Referencia
          </a>
          <a href="#catalogo" className="transition-colors hover:text-raity-forest">
            Catalogo de Lotes
          </a>
          <a href="#valoracion" className="transition-colors hover:text-raity-forest">
            Valoracion Tecnica
          </a>
          <a href="#liquidacion" className="transition-colors hover:text-raity-forest">
            Red Exportadora & Escrow
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenRfq('supplier')}
            className="hidden rounded-md border border-raity-teal/25 px-3.5 py-2 text-xs font-semibold text-raity-teal transition-colors hover:border-raity-teal hover:bg-raity-bg sm:inline-flex"
          >
            Publicar Lote
          </button>
          <button
            type="button"
            onClick={() => onOpenRfq('buyer')}
            className="inline-flex items-center gap-1.5 rounded-md bg-raity-forest px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-raity-teal"
          >
            Solicitar Acceso B2B
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
