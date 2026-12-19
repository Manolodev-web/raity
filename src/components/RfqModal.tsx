import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { ProductLot } from '../data/marketplaceData';

interface RfqModalProps {
  isOpen: boolean;
  mode: 'buyer' | 'supplier';
  selectedLot: ProductLot | null;
  onClose: () => void;
}

export function RfqModal({ isOpen, mode, selectedLot, onClose }: RfqModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState(mode === 'buyer' ? 'Alemania' : 'Bolivia');
  const [email, setEmail] = useState('');
  const [volumeTons, setVolumeTons] = useState(
    selectedLot ? String(selectedLot.moqTons) : '18'
  );
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setCompanyName('');
    setEmail('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-raity-teal/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-xl border border-raity-border bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-raity-border bg-raity-teal px-6 py-4 text-white">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-raity-gold">
              {mode === 'buyer' ? 'Solicitud de Cotizacion B2B (RFQ)' : 'Registro de Oferta en Origen'}
            </span>
            <h3 className="text-base font-bold">
              {selectedLot
                ? `Lote ${selectedLot.lotCode} · ${selectedLot.category}`
                : mode === 'buyer'
                  ? 'Conectar con Proveedores Verificados'
                  : 'Publicar Lote Agricola Boliviano'}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-md p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Cerrar ventana"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-raity-olive/15 text-raity-forest">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h4 className="mt-4 text-lg font-bold text-raity-teal">
              Solicitud Registrada en Plataforma
            </h4>
            <p className="mt-2 text-sm text-raity-teal/75">
              Nuestro equipo de mesa comercial y verificacion KYB procesara la solicitud de{' '}
              <strong>{companyName || 'su organizacion'}</strong> y enviara la ficha tecnica
              y terminos de referencia en menos de 24 horas habiles.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 rounded-md bg-raity-teal px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-raity-forest"
            >
              Volver al Marketplace
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {selectedLot && (
              <div className="rounded-lg border border-raity-border bg-raity-bg p-3 text-xs">
                <div className="font-bold text-raity-teal">{selectedLot.title}</div>
                <div className="mt-1 flex items-center justify-between text-raity-teal/75">
                  <span>Proveedor: {selectedLot.supplierName}</span>
                  <span className="font-mono-num font-bold text-raity-forest">
                    ${selectedLot.fobPriceUsd.toLocaleString('en-US')}/TM ({selectedLot.incoterm})
                  </span>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-raity-teal">
                  Razon Social / Empresa
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Ej. EuroFood Imports GmbH"
                  className="mt-1 w-full rounded-md border border-raity-border px-3 py-2 text-sm text-raity-teal focus:border-raity-forest focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-raity-teal">
                  Pais de Operacion
                </label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1 w-full rounded-md border border-raity-border px-3 py-2 text-sm text-raity-teal focus:border-raity-forest focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-raity-teal">
                  Correo Corporativo
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="compras@empresa.com"
                  className="mt-1 w-full rounded-md border border-raity-border px-3 py-2 text-sm text-raity-teal focus:border-raity-forest focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-raity-teal">
                  Volumen Estimado (TM)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  required
                  value={volumeTons}
                  onChange={(e) => setVolumeTons(e.target.value)}
                  className="mt-1 w-full rounded-md border border-raity-border px-3 py-2 font-mono-num text-sm text-raity-teal focus:border-raity-forest focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-raity-teal">
                Requisitos de Certificacion, Puerto Destino o Muestra
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Indique puerto destino, Incoterm preferido o necesidad de analisis fisicoquimico especifico..."
                className="mt-1 w-full rounded-md border border-raity-border px-3 py-2 text-sm text-raity-teal focus:border-raity-forest focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-raity-teal/70">
              <ShieldCheck className="h-4 w-4 shrink-0 text-raity-forest" />
              <span>
                MVP Demostrativo: Los datos ingresados simulan el flujo B2B de verificacion y
                cotizacion comercial.
              </span>
            </div>

            <div className="flex justify-end gap-3 border-t border-raity-border pt-4">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-md border border-raity-border px-4 py-2 text-xs font-semibold text-raity-teal hover:bg-raity-bg"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-md bg-raity-forest px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-raity-teal"
              >
                {mode === 'buyer' ? 'Enviar Solicitud RFQ' : 'Enviar Ficha de Lote'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
