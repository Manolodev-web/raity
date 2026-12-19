import {
  ArrowRight,
  BadgeCheck,
  Building2,
  FlaskConical,
  Landmark,
  TrendingUp,
} from 'lucide-react';

interface HeroProps {
  onOpenRfq: (mode: 'buyer' | 'supplier') => void;
}

export function Hero({ onOpenRfq }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-raity-border bg-raity-teal text-white"
    >
      {/* Subtle architectural grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #EBCF88 1px, transparent 1px), linear-gradient(to bottom, #EBCF88 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Core B2B Value Proposition */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-raity-gold/30 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-raity-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-raity-olive" />
              Conectando el campo boliviano con el comercio global
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Infraestructura B2B para la exportación de materias primas agrícolas de Bolivia
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]">
              Conectamos a productores, asociaciones y procesadoras certificadas con
              compradores industriales e importadores internacionales. Valore cada lote de
              quinua real, cacao nativo, café de altura, castaña y amaranto con análisis de
              laboratorio, precios de referencia y liquidación protegida.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 rounded-md bg-raity-olive px-5 py-3 text-sm font-bold text-raity-teal shadow-sm transition-colors hover:bg-raity-gold"
              >
                Explorar Lotes Disponibles
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenRfq('buyer')}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-raity-gold/60 hover:bg-white/10"
              >
                Solicitar Cotización (RFQ)
              </button>
            </div>

            {/* Institutional Trust Metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-7 sm:grid-cols-4">
              <div>
                <div className="font-mono-num text-xl font-bold text-raity-gold">48+</div>
                <div className="mt-0.5 text-xs text-white/70">
                  Asociaciones y proveedores KYB
                </div>
              </div>
              <div>
                <div className="font-mono-num text-xl font-bold text-raity-gold">18</div>
                <div className="mt-0.5 text-xs text-white/70">
                  Destinos en Europa, EE.UU. y Asia
                </div>
              </div>
              <div>
                <div className="font-mono-num text-xl font-bold text-raity-gold">100%</div>
                <div className="mt-0.5 text-xs text-white/70">
                  Lotes con ficha de laboratorio
                </div>
              </div>
              <div>
                <div className="font-mono-num text-xl font-bold text-raity-gold">Escrow</div>
                <div className="mt-0.5 text-xs text-white/70">
                  Custodia y conversion FX aliada
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Photography + Market Telemetry Overlay */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#122427] shadow-2xl">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/hero-agroexport.jpg"
                  alt="Inspeccion de calidad de quinua real, cacao nativo y cafe especial boliviano para exportacion"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Top image badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-md bg-raity-teal/90 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm border border-white/15">
                <FlaskConical className="h-3.5 w-3.5 text-raity-gold" />
                CONTROL DE CALIDAD EN ORIGEN · BOLIVIA
              </div>

              {/* Bottom Market Reference Summary Panel */}
              <div className="border-t border-white/15 bg-[#132629]/95 p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-raity-gold">
                    Indices de Referencia FOB · Cosecha 2026
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-raity-olive">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Actualizado hoy
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="rounded-md border border-white/10 bg-white/5 p-3">
                    <div className="text-[11px] font-medium text-white/70">
                      Quinua Real Organica
                    </div>
                    <div className="mt-1 flex items-baseline justify-between font-mono-num">
                      <span className="text-sm font-bold text-white">$2,840/TM</span>
                      <span className="text-[11px] font-semibold text-raity-olive">+2.4%</span>
                    </div>
                  </div>

                  <div className="rounded-md border border-white/10 bg-white/5 p-3">
                    <div className="text-[11px] font-medium text-white/70">
                      Cacao Fino Alto Beni
                    </div>
                    <div className="mt-1 flex items-baseline justify-between font-mono-num">
                      <span className="text-sm font-bold text-white">$4,620/TM</span>
                      <span className="text-[11px] font-semibold text-raity-olive">+3.1%</span>
                    </div>
                  </div>

                  <div className="rounded-md border border-white/10 bg-white/5 p-3">
                    <div className="text-[11px] font-medium text-white/70">
                      Cafe Yungas 86.5+ SCA
                    </div>
                    <div className="mt-1 flex items-baseline justify-between font-mono-num">
                      <span className="text-sm font-bold text-white">$6,150/TM</span>
                      <span className="text-[11px] font-semibold text-raity-olive">+1.8%</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-white/70">
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="h-3.5 w-3.5 text-raity-olive" />
                    Verificacion documental SENASAG y EUDR
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-raity-gold" />
                    Red de exportadoras habilitadas
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Landmark className="h-3.5 w-3.5 text-raity-gold" />
                    Liquidacion con aliados FX
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
