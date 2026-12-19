import { useState } from 'react';
import {
  BadgeCheck,
  FlaskConical,
  MapPin,
  Scale,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import {
  PRODUCT_LOTS,
  type ProductCategory,
  type ProductLot,
} from '../data/marketplaceData';

interface CatalogSectionProps {
  onSelectLotForRfq: (lot: ProductLot) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Todos',
  'Cacao',
  'Quinua',
  'Cafe',
  'Castana',
  'Amaranto',
  'Frutas Exoticas',
];

export function CatalogSection({ onSelectLotForRfq }: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todos');
  const [onlyEudr, setOnlyEudr] = useState(false);

  const filteredLots = PRODUCT_LOTS.filter((lot) => {
    const matchesCategory =
      selectedCategory === 'Todos' || lot.category === selectedCategory;
    const matchesEudr = !onlyEudr || lot.certifications.includes('EUDR Trazable');
    return matchesCategory && matchesEudr;
  });

  return (
    <section id="catalogo" className="border-b border-raity-border bg-raity-bg py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-raity-forest">
              Marketplace B2B de Origen
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-raity-teal sm:text-3xl">
              Lotes Verificados Disponibles para Exportacion
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-raity-teal/75">
              Cada lote incluye respaldo de asociacion o procesadora verificada, analisis
              de laboratorio independiente, puntaje agroecologico y operador exportador
              asignado.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOnlyEudr((prev) => !prev)}
            className={`inline-flex items-center gap-2 self-start rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors lg:self-auto ${
              onlyEudr
                ? 'border-raity-forest bg-raity-forest text-white'
                : 'border-raity-border bg-white text-raity-teal hover:border-raity-teal/40'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Solo lotes con cumplimiento EUDR (UE)
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2 border-b border-raity-border pb-4">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-raity-teal text-raity-gold shadow-xs'
                    : 'bg-white text-raity-teal/80 border border-raity-border hover:border-raity-teal/40 hover:text-raity-teal'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Lot Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredLots.map((lot) => (
            <article
              key={lot.id}
              className="flex flex-col overflow-hidden rounded-xl border border-raity-border bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              {/* Image Header */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-raity-teal">
                <img
                  src={lot.image}
                  alt={lot.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded bg-raity-teal/90 px-2.5 py-1 font-mono-num text-[11px] font-semibold text-raity-gold backdrop-blur-xs">
                    {lot.lotCode}
                  </span>
                  <span className="rounded bg-white/95 px-2.5 py-1 text-[11px] font-bold text-raity-teal">
                    {lot.category}
                  </span>
                </div>
                <div className="absolute right-3 bottom-3 rounded bg-raity-forest/95 px-2.5 py-1 font-mono-num text-[11px] font-semibold text-white">
                  Score Agroecologico: {lot.agroecologicalScore}/100
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-raity-earth">
                    <BadgeCheck className="h-3.5 w-3.5 text-raity-forest" />
                    {lot.supplierName}
                  </span>
                  <span className="font-mono-num text-[11px] text-raity-teal/65">
                    {lot.altitude}
                  </span>
                </div>

                <h3 className="mt-2 text-base font-bold leading-snug text-raity-teal">
                  {lot.title}
                </h3>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-raity-teal/75">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-raity-forest" />
                  <span>{lot.originRegion} · {lot.harvestWindow}</span>
                </div>

                {/* Lab & Technical Metrics Box */}
                <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg border border-raity-border bg-raity-bg p-3 text-xs">
                  <div>
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-raity-teal/60">
                      <FlaskConical className="h-3 w-3 text-raity-forest" />
                      {lot.labMetricLabel}
                    </div>
                    <div className="mt-0.5 font-mono-num font-bold text-raity-teal">
                      {lot.labMetricValue}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-raity-teal/60">
                      <Scale className="h-3 w-3 text-raity-earth" />
                      Volumen / MOQ
                    </div>
                    <div className="mt-0.5 font-mono-num font-bold text-raity-teal">
                      {lot.availableTons} TM / {lot.moqTons} TM
                    </div>
                  </div>
                </div>

                {/* Certifications */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {lot.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="rounded border border-raity-olive/30 bg-raity-olive/10 px-2 py-0.5 text-[10px] font-semibold text-raity-forest"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                {/* Pricing & Action Footer */}
                <div className="mt-auto border-t border-raity-border pt-4">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-raity-teal/60">
                        Precio {lot.incoterm}
                      </div>
                      <div className="font-mono-num text-xl font-extrabold text-raity-teal">
                        ${lot.fobPriceUsd.toLocaleString('en-US')}{' '}
                        <span className="text-xs font-medium text-raity-teal/70">/ TM</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectLotForRfq(lot)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-raity-teal px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-raity-forest"
                    >
                      Cotizar Lote
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] text-raity-earth font-medium">
                    {lot.referenceSpread}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
