export function Footer() {
  return (
    <footer className="bg-[#122427] text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-lg font-extrabold tracking-tight text-white">
              RAITY <span className="text-raity-gold">BOLIVIA</span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/65">
              Plataforma tecnologica B2B para la comercializacion internacional de materias
              primas agricolas bolivianas con precios de referencia, valoracion tecnica de
              laboratorio, red exportadora y liquidacion segura.
            </p>
            <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-raity-olive">
              Conectando el campo boliviano con el mundo
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Plataforma
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-white/70">
              <li>
                <a href="#precios" className="hover:text-raity-gold">
                  Precios de Referencia
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-raity-gold">
                  Catalogo de Lotes
                </a>
              </li>
              <li>
                <a href="#valoracion" className="hover:text-raity-gold">
                  Valoracion Agroecologica
                </a>
              </li>
              <li>
                <a href="#liquidacion" className="hover:text-raity-gold">
                  Red Exportadora y Escrow
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Cobertura de Origen
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-white/70">
              <li>Altiplano Sur: Quinua Real</li>
              <li>Alto Beni & Amazonia: Cacao y Castana</li>
              <li>Yungas: Cafe Especial de Altura</li>
              <li>Valles y Tropico: Amaranto y Frutas Exoticas</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] text-white/55 sm:flex-row sm:items-center">
          <span>
            &copy; 2026 Raity Bolivia. Todos los derechos reservados. Prototipo MVP con datos
            comerciales de muestra.
          </span>
          <span className="font-mono-num">
            Estandares B2B: KYB · AML · EUDR · SENASAG
          </span>
        </div>
      </div>
    </footer>
  );
}
