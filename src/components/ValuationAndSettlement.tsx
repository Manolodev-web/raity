import {
  FileCheck2,
  FlaskConical,
  Globe2,
  Landmark,
  Lock,
  Network,
  ShieldCheck,
  Sprout,
  Truck,
} from 'lucide-react';
import { EXPORT_ALLIES } from '../data/marketplaceData';

interface ValuationAndSettlementProps {
  onOpenRfq: (mode: 'buyer' | 'supplier') => void;
}

export function ValuationAndSettlement({ onOpenRfq }: ValuationAndSettlementProps) {
  return (
    <>
      {/* Technical Quality Valuation & Agroecological Scoring */}
      <section id="valoracion" className="border-b border-raity-border bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-raity-forest">
              Estandarizacion Internacional
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-raity-teal sm:text-3xl">
              Valoracion Objetiva por Calidad, Certificacion y Laboratorio
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-raity-teal/75">
              Eliminamos la fijacion opaca de precios. En Raity Bolivia, la prima comercial de
              cada lote se calcula de forma transparente a partir de cuatro pilares
              auditables.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-raity-border bg-raity-bg p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-raity-teal text-raity-gold">
                <FlaskConical className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-raity-teal">
                Analisis Fisicoquimico
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-raity-teal/75">
                Certificados acreditados de humedad, metales pesados (cadmio), aflatoxinas,
                saponina, proteina y perfil sensorial antes del embarque.
              </p>
            </div>

            <div className="rounded-xl border border-raity-border bg-raity-bg p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-raity-forest text-white">
                <Sprout className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-raity-teal">
                Puntaje Agroecologico
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-raity-teal/75">
                Evaluacion de manejo de suelos, conservacion forestal, biodiversidad y uso
                responsable de recursos hidricos en regiones andinas y amazonicas.
              </p>
            </div>

            <div className="rounded-xl border border-raity-border bg-raity-bg p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-raity-earth text-raity-gold">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-raity-teal">
                Certificaciones y EUDR
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-raity-teal/75">
                Validacion documental de sellos USDA Organic, EU Organic, Fair Trade, BRCGS
                y poligonos georreferenciados libres de deforestacion.
              </p>
            </div>

            <div className="rounded-xl border border-raity-border bg-raity-bg p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-raity-olive text-raity-teal">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-raity-teal">
                Verificacion KYB en Origen
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-raity-teal/75">
                Auditoria legal y operativa de cooperativas, asociaciones productoras y
                empresas exportadoras registradas con cumplimiento sanitario SENASAG.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Settlement, FX & Export Network */}
      <section
        id="liquidacion"
        className="border-b border-raity-border bg-raity-teal py-16 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left: Payment & Escrow Architecture */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-raity-gold">
                Arquitectura Financiera y Logistica
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Pagos Internacionales, Conversion FX y Red de Exportadores
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Reducimos las barreras financieras del comercio transfronterizo mediante
                aliados financieros regulados y una red de empresas exportadoras habilitadas.
                Los fondos operan bajo esquema de custodia por hitos hasta verificar la
                documentacion aduanera.
              </p>

              {/* 4-Step Milestone Settlement */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-white/15 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs font-bold text-raity-gold">
                      FASE 01
                    </span>
                    <Lock className="h-4 w-4 text-raity-olive" />
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">
                    Contrato Digital e Incoterms
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Acuerdo formal de especificaciones de laboratorio, volumen, puerto de
                    embarque y condiciones FOB o CIF.
                  </p>
                </div>

                <div className="rounded-lg border border-white/15 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs font-bold text-raity-gold">
                      FASE 02
                    </span>
                    <Landmark className="h-4 w-4 text-raity-gold" />
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">
                    Custodia Multidivisa (Escrow)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    El comprador fondea en USD o EUR a traves de aliados financieros con
                    cumplimiento AML/KYC internacional.
                  </p>
                </div>

                <div className="rounded-lg border border-white/15 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs font-bold text-raity-gold">
                      FASE 03
                    </span>
                    <Truck className="h-4 w-4 text-raity-olive" />
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">
                    Despacho y Verificacion B/L
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    La empresa exportadora aliada consolida la carga, emite certificados
                    fitosanitarios y carga el conocimiento de embarque.
                  </p>
                </div>

                <div className="rounded-lg border border-white/15 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs font-bold text-raity-gold">
                      FASE 04
                    </span>
                    <Globe2 className="h-4 w-4 text-raity-gold" />
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">
                    Conversion FX y Dispersion
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Liquidacion transparente y dispersion al productor y operador logistico
                    sobre libro contable auditable de doble entrada.
                  </p>
                </div>
              </div>

              {/* Payment Gateway Evolution Roadmap Callout */}
              <div className="mt-6 rounded-lg border border-raity-gold/35 bg-[#132629] p-4">
                <div className="flex items-start gap-3">
                  <Network className="mt-0.5 h-5 w-5 shrink-0 text-raity-gold" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-raity-gold">
                      Hoja de Ruta Tecnologica: Hacia Pasarela de Pago Agroexportadora
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Nuestra arquitectura financiera desacoplada opera en esta primera etapa
                      con aliados de liquidacion y conversion de divisas, preparando la
                      infraestructura contable y regulatoria para operar como pasarela B2B
                      especializada del sector agroindustrial.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Export & Financial Allies */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-white/5 p-6">
                <h3 className="text-base font-bold text-white">
                  Red de Aliados Exportadores y Financieros
                </h3>
                <p className="mt-1 text-xs text-white/70">
                  Ecosistema habilitado para consolidacion aduanera, logistica internacional y
                  liquidacion segura.
                </p>

                <div className="mt-5 space-y-4">
                  {EXPORT_ALLIES.map((ally) => (
                    <div
                      key={ally.id}
                      className="rounded-lg border border-white/10 bg-[#132629] p-4"
                    >
                      <div className="text-sm font-bold text-raity-gold">{ally.name}</div>
                      <div className="mt-0.5 text-xs font-medium text-white/90">
                        {ally.role}
                      </div>
                      <div className="mt-2.5 space-y-1 border-t border-white/10 pt-2.5 text-[11px] text-white/70">
                        <div>Corredor: {ally.corridor}</div>
                        <div>Capacidad: {ally.capacity}</div>
                        <div className="text-raity-olive font-medium">{ally.compliance}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <div className="text-xs font-semibold text-white/85">
                    Modelo de Negocio Transparente
                  </div>
                  <p className="mt-1 text-xs text-white/65">
                    Comision estandar por transaccion cerrada mas servicios complementarios de
                    inspeccion de laboratorio, trazabilidad y gestion documental.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenRfq('supplier')}
                    className="mt-4 w-full rounded-md bg-raity-olive py-2.5 text-xs font-bold text-raity-teal transition-colors hover:bg-raity-gold"
                  >
                    Postular como Proveedor o Aliado Exportador
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
