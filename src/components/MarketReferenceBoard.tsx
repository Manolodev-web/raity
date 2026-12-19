import { TrendingUp, TrendingDown, Info } from 'lucide-react';
import { REFERENCE_INDICES } from '../data/marketplaceData';

export function MarketReferenceBoard() {
  return (
    <section id="precios" className="border-b border-raity-border bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-raity-forest">
              Transparencia de Mercado
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-raity-teal sm:text-3xl">
              Precios de Referencia por Calidad y Origen
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-raity-teal/75">
              Cotizaciones orientativas basadas en estandares de exportacion boliviana (FOB
              puerto de salida). Los lotes con mejores metricas fisicoquimicas y
              certificaciones agroecologicas reciben primas sobre el indice base.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-md border border-raity-border bg-raity-bg px-3.5 py-2 text-xs text-raity-teal/80">
            <Info className="h-4 w-4 shrink-0 text-raity-earth" />
            <span>Datos referenciales de muestra · Unidad: Tonelada Metrica (TM)</span>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-raity-border bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-raity-border bg-raity-bg text-[11px] font-bold uppercase tracking-wider text-raity-teal/75">
                  <th className="px-5 py-3.5">Materia Prima / Grado</th>
                  <th className="px-5 py-3.5">Origen Principal</th>
                  <th className="px-5 py-3.5">Parametro de Laboratorio Base</th>
                  <th className="px-5 py-3.5">Incoterm / MOQ</th>
                  <th className="px-5 py-3.5 text-right">Precio Ref. (USD/TM)</th>
                  <th className="px-5 py-3.5 text-right">Var. 30d</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-raity-border">
                {REFERENCE_INDICES.map((item) => {
                  const isPositive = item.deltaPercent >= 0;
                  return (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-raity-bg/60"
                    >
                      <td className="px-5 py-4">
                        <div className="font-bold text-raity-teal">{item.commodity}</div>
                        <div className="mt-0.5 text-xs text-raity-earth font-medium">
                          {item.grade}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-raity-teal/85">
                        {item.origin}
                      </td>
                      <td className="px-5 py-4 font-mono-num text-xs text-raity-teal/80">
                        {item.labStandard}
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-xs font-semibold text-raity-teal">
                          {item.incoterm}
                        </div>
                        <div className="mt-0.5 font-mono-num text-[11px] text-raity-teal/65">
                          Min: {item.moq}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right font-mono-num text-base font-bold text-raity-teal">
                        ${item.fobPriceUsd.toLocaleString('en-US')}
                      </td>
                      <td className="px-5 py-4 text-right font-mono-num">
                        <span
                          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold ${
                            isPositive
                              ? 'bg-raity-olive/15 text-raity-forest'
                              : 'bg-raity-earth/10 text-raity-earth'
                          }`}
                        >
                          {isPositive ? (
                            <TrendingUp className="h-3 w-3" />
                          ) : (
                            <TrendingDown className="h-3 w-3" />
                          )}
                          {isPositive ? `+${item.deltaPercent}%` : `${item.deltaPercent}%`}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
