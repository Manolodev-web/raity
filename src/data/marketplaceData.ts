export type ProductCategory =
  | 'Todos'
  | 'Quinua'
  | 'Cacao'
  | 'Cafe'
  | 'Castana'
  | 'Amaranto'
  | 'Frutas Exoticas';

export interface ReferenceIndex {
  id: string;
  commodity: string;
  grade: string;
  origin: string;
  fobPriceUsd: number;
  unit: string;
  deltaPercent: number;
  moq: string;
  incoterm: string;
  labStandard: string;
}

export interface ProductLot {
  id: string;
  lotCode: string;
  category: Exclude<ProductCategory, 'Todos'>;
  title: string;
  supplierName: string;
  supplierType: string;
  originRegion: string;
  altitude: string;
  image: string;
  fobPriceUsd: number;
  referenceSpread: string;
  availableTons: number;
  moqTons: number;
  incoterm: string;
  moisturePct: string;
  labMetricLabel: string;
  labMetricValue: string;
  agroecologicalScore: number;
  certifications: string[];
  exportPartner: string;
  harvestWindow: string;
}

export interface ExportAlly {
  id: string;
  name: string;
  role: string;
  corridor: string;
  capacity: string;
  compliance: string;
}

export const REFERENCE_INDICES: ReferenceIndex[] = [
  {
    id: 'idx-quinoa',
    commodity: 'Quinua Real Blanca / Tricolor',
    grade: 'Grado Exportacion >= 2.2 mm',
    origin: 'Oruro - Potosi (Salar de Uyuni)',
    fobPriceUsd: 2840,
    unit: 'TM',
    deltaPercent: 2.4,
    moq: '18 TM (1x20ft)',
    incoterm: 'FOB Arica / Matarani',
    labStandard: 'Saponina < 0.04% | Humedad 11.2%',
  },
  {
    id: 'idx-cacao',
    commodity: 'Cacao Nativo Amazonico Fino',
    grade: 'Fermentacion >= 82%',
    origin: 'Alto Beni - La Paz / Beni',
    fobPriceUsd: 4620,
    unit: 'TM',
    deltaPercent: 3.1,
    moq: '12.5 TM',
    incoterm: 'FOB Arica / CIF Rotterdam',
    labStandard: 'Cadmio < 0.35 ppm | Humedad 7.0%',
  },
  {
    id: 'idx-cafe',
    commodity: 'Cafe Arabica Especial de Altura',
    grade: 'Puntaje SCA 86.5+ (SHG)',
    origin: 'Caranavi - Yungas, La Paz',
    fobPriceUsd: 6150,
    unit: 'TM',
    deltaPercent: 1.8,
    moq: '5 TM (Micro-lotes)',
    incoterm: 'FOB Arica / FCA El Alto',
    labStandard: 'Malla 16+ | Defectos 0/300g',
  },
  {
    id: 'idx-castana',
    commodity: 'Castana Amazonica (Nuez de Brasil)',
    grade: 'Calibre Medium / Midget',
    origin: 'Riberalta - Pando / Beni',
    fobPriceUsd: 7890,
    unit: 'TM',
    deltaPercent: -0.6,
    moq: '16 TM (1x20ft)',
    incoterm: 'FOB Arica / CIF Hamburgo',
    labStandard: 'Aflatoxinas < 2 ppb | Humedad 3.8%',
  },
  {
    id: 'idx-amaranto',
    commodity: 'Amaranto Organico Certificado',
    grade: 'Pureza 99.95%',
    origin: 'Padilla - Chuquisaca / Tarija',
    fobPriceUsd: 2190,
    unit: 'TM',
    deltaPercent: 1.2,
    moq: '20 TM',
    incoterm: 'FOB Arica / Iquique',
    labStandard: 'Proteina >= 14.8% | Libre Gluten',
  },
  {
    id: 'idx-frutas',
    commodity: 'Asai y Copoazu Liofilizado',
    grade: 'Polvo Organico / Pulpa IQF',
    origin: 'Tropico de Cochabamba / Santa Cruz',
    fobPriceUsd: 11400,
    unit: 'TM',
    deltaPercent: 4.5,
    moq: '2 TM',
    incoterm: 'CIP Miami / CIF Amberes',
    labStandard: 'ORAC Certificado | Sin Conservantes',
  },
];

export const PRODUCT_LOTS: ProductLot[] = [
  {
    id: 'lot-01',
    lotCode: 'RTY-CAC-2026-014',
    category: 'Cacao',
    title: 'Cacao Nativo Criollo Fermentado (Grado Fino de Aroma)',
    supplierName: 'Cacaotex Bolivia S.R.L.',
    supplierType: 'Procesadora y Cooperativa Asociada',
    originRegion: 'Alto Beni, La Paz',
    altitude: '480 - 750 msnm',
    image: '/images/lot-cacao.jpg',
    fobPriceUsd: 4680,
    referenceSpread: '+4.2% sobre ref. base por baja carga de cadmio',
    availableTons: 38,
    moqTons: 10,
    incoterm: 'FOB Arica',
    moisturePct: '6.8%',
    labMetricLabel: 'Fermentacion / Cadmio',
    labMetricValue: '86% / 0.28 ppm',
    agroecologicalScore: 96,
    certifications: ['USDA Organic', 'EU Organic', 'EUDR Trazable', 'Fair Trade'],
    exportPartner: 'AndesLogistics Export S.A.',
    harvestWindow: 'Cosecha 2026 · Entrega inmediata',
  },
  {
    id: 'lot-02',
    lotCode: 'RTY-QUI-2026-089',
    category: 'Quinua',
    title: 'Quinua Real Blanca Perlada y Tricolor Libre de Saponina',
    supplierName: 'QuinuaReal Altiplano S.A.',
    supplierType: 'Consorcio de Productores del Altiplano Sur',
    originRegion: 'Salinas de Garci Mendoza, Oruro',
    altitude: '3,750 msnm',
    image: '/images/lot-quinoa.jpg',
    fobPriceUsd: 2890,
    referenceSpread: '+1.8% sobre ref. FOB por granulometria >= 2.3 mm',
    availableTons: 120,
    moqTons: 18,
    incoterm: 'FOB Arica',
    moisturePct: '10.9%',
    labMetricLabel: 'Pureza / Saponina',
    labMetricValue: '99.96% / 0.02%',
    agroecologicalScore: 94,
    certifications: ['USDA Organic', 'EU Organic', 'Denominacion de Origen', 'Kosher'],
    exportPartner: 'Corredor Pacifico Cargo',
    harvestWindow: 'Campana 2026 · Stock verificado',
  },
  {
    id: 'lot-03',
    lotCode: 'RTY-CAF-2026-032',
    category: 'Cafe',
    title: 'Cafe Verde Arabica Caturra & Typica Lavado de Altura',
    supplierName: 'Cafe Yungas Origen',
    supplierType: 'Asociacion Cafetalera de Altura',
    originRegion: 'Caranavi, La Paz',
    altitude: '1,720 msnm',
    image: '/images/lot-coffee.jpg',
    fobPriceUsd: 6240,
    referenceSpread: '+6.5% sobre bolsa NY por puntaje SCA 87.25',
    availableTons: 19,
    moqTons: 3,
    incoterm: 'FOB Arica / FCA',
    moisturePct: '10.6%',
    labMetricLabel: 'Puntaje SCA / Malla',
    labMetricValue: '87.25 pts / 16+',
    agroecologicalScore: 97,
    certifications: ['Rainforest Alliance', 'EU Organic', 'Fair Trade', 'EUDR Trazable'],
    exportPartner: 'AndesLogistics Export S.A.',
    harvestWindow: 'Cosecha Tardía · Muestras disponibles',
  },
  {
    id: 'lot-04',
    lotCode: 'RTY-CAS-2026-051',
    category: 'Castana',
    title: 'Castana Amazonica Beneficiada al Vacio (Calibre Medium)',
    supplierName: 'Castanex Pando S.A.',
    supplierType: 'Beneficiadora Forestal Certificada',
    originRegion: 'Riberalta, Beni - Pando',
    altitude: '170 msnm',
    image: '/images/lot-castana.jpg',
    fobPriceUsd: 7890,
    referenceSpread: 'Precio alineado a indice Rotterdam CIF/FOB',
    availableTons: 64,
    moqTons: 16,
    incoterm: 'FOB Arica',
    moisturePct: '3.6%',
    labMetricLabel: 'Aflatoxinas / Humedad',
    labMetricValue: '< 1.2 ppb / 3.6%',
    agroecologicalScore: 95,
    certifications: ['EUDR Trazable', 'BRCGS Food', 'USDA Organic', 'Fair Trade'],
    exportPartner: 'TransAndina Reefer & Dry',
    harvestWindow: 'Zafra 2026 · Empaque al vacio 20kg',
  },
  {
    id: 'lot-05',
    lotCode: 'RTY-AMA-2026-021',
    category: 'Amaranto',
    title: 'Amaranto Dorado Organico Seleccion Optica Laser',
    supplierName: 'Amaranthus Andina Coop.',
    supplierType: 'Cooperativa Agricola de Valles Interandinos',
    originRegion: 'Padilla, Chuquisaca',
    altitude: '2,150 msnm',
    image: '/images/lot-amaranth.jpg',
    fobPriceUsd: 2210,
    referenceSpread: '+0.9% sobre indice regional por contenido proteico',
    availableTons: 85,
    moqTons: 20,
    incoterm: 'FOB Iquique',
    moisturePct: '11.4%',
    labMetricLabel: 'Proteina / Pureza',
    labMetricValue: '15.2% / 99.95%',
    agroecologicalScore: 91,
    certifications: ['USDA Organic', 'Non-GMO', 'Gluten-Free Certified'],
    exportPartner: 'Corredor Pacifico Cargo',
    harvestWindow: 'Disponible · Sacos 25kg / Big Bag',
  },
  {
    id: 'lot-06',
    lotCode: 'RTY-FRU-2026-008',
    category: 'Frutas Exoticas',
    title: 'Asai Silvestre y Copoazu Liofilizado Grado Nutracéutico',
    supplierName: 'Frutex Tropico Export',
    supplierType: 'Planta Agroindustrial Certificada HACCP',
    originRegion: 'Villa Tunari, Cochabamba',
    altitude: '320 msnm',
    image: '/images/lot-fruits.jpg',
    fobPriceUsd: 11400,
    referenceSpread: '+5.1% por certificacion antioxidante ORAC',
    availableTons: 11,
    moqTons: 1.5,
    incoterm: 'CIP Miami / Madrid',
    moisturePct: '3.2%',
    labMetricLabel: 'Antocianinas / Malla',
    labMetricValue: '420 mg/100g / 80',
    agroecologicalScore: 93,
    certifications: ['HACCP', 'USDA Organic', 'EUDR Trazable', 'ISO 22000'],
    exportPartner: 'AndesLogistics Export S.A.',
    harvestWindow: 'Produccion continua bajo pedido',
  },
];

export const EXPORT_ALLIES: ExportAlly[] = [
  {
    id: 'ally-1',
    name: 'AndesLogistics Export S.A.',
    role: 'Operador Aduanero y Consolidacion FCL/LCL',
    corridor: 'La Paz / Santa Cruz -> Arica / Rotterdam / Miami',
    capacity: '140+ contenedores anuales gestionados',
    compliance: 'OEA Certificado · SENASAG · Camara Exportadores',
  },
  {
    id: 'ally-2',
    name: 'Corredor Pacifico Cargo',
    role: 'Transporte Terrestre de Carga Seca y Granos',
    corridor: 'Oruro / Potosi / Chuquisaca -> Puertos Arica e Iquique',
    capacity: 'Flota GPS con sellos electronicos aduaneros',
    compliance: 'Seguro Internacional de Carga CMR / Cláusula A',
  },
  {
    id: 'ally-3',
    name: 'Alianza FX Clearing & Escrow',
    role: 'Aliado Financiero de Liquidacion Multidivisa',
    corridor: 'Liquidacion USD / EUR / CHF -> Dispersion local',
    capacity: 'Cuentas de custodia por hitos de embarque (B/L)',
    compliance: 'Estandar AML / KYC / KYB Internacional',
  },
];
