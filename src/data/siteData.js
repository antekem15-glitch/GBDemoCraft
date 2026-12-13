export const COMPANY = {
  name: 'Cotswold & Severn Thermal Ltd [DEMO]',
  shortName: 'Cotswold & Severn Thermal [DEMO]',
  tagline: 'Air Source Heat Pumps, Solar PV & Home Heating Engineering across England',
  jurisdiction: 'England & Wales',
  companyNumber: '00000000 (Registered in England and Wales) [DEMO]',
  vatNumber: 'GB 000 0000 00 [DEMO]',
  registeredOffice:
    'Unit 9, Staverton Technology Park, Cheltenham, Gloucestershire, GL51 6XX, England [DEMO]',
  phoneGeneral: '01242 555 014',
  phoneGeneralHref: 'tel:+441242555014',
  phoneEmergency: '01242 555 019',
  phoneEmergencyHref: 'tel:+441242555019',
  emailGeneral: 'surveys@cotswoldthermal-demo.co.uk',
  emailPrivacy: 'privacy@cotswoldthermal-demo.co.uk',
  emailAccessibility: 'accessibility@cotswoldthermal-demo.co.uk',
  hours: 'Mon to Fri 08:00 to 18:00 · 24/7 Heating Breakdown Dispatch',
  callbackSla: 'Engineer callback within 2 working hours [DEMO SLA]',
  googleRatingDemo: '4.9 / 5',
  reviewCountDemo: '168 sample reviews [DEMO]',
  installCountDemo: '740+ England retrofits [DEMO]',
  insuranceDemo: '£5,000,000 Public & Products Liability [DEMO]',
};

export const ACCREDITATIONS = [
  {
    code: 'MCS-00000 [DEMO]',
    title: 'MCS Certified Installer',
    detail: 'Required certification for £7,500 Boiler Upgrade Scheme vouchers and Smart Export Guarantee [DEMO].',
  },
  {
    code: 'GAS SAFE [DEMO]',
    title: 'Gas Safe Registered',
    detail: 'Licensed safe capping and removal of legacy mains gas and LPG boilers [DEMO].',
  },
  {
    code: 'NICEIC [DEMO]',
    title: 'NICEIC Approved Contractor',
    detail: 'Part P electrical compliance, dedicated rotary isolators, and DNO G98/G99 applications [DEMO].',
  },
  {
    code: 'REFCOM [DEMO]',
    title: 'F-Gas & TrustMark Listed',
    detail: 'Certified handling of R290/R32 refrigerant systems and workmanship warranty backing [DEMO].',
  },
];

export const SERVICE_COUNTIES = [
  {
    id: 'gloucestershire',
    name: 'Gloucestershire',
    prefixes: ['GL'],
    hubDistance: 'Cheltenham Main Depot (GL51)',
    surveyLeadTime: 'Within 3 working days [DEMO]',
    emergencyResponse: 'Under 3 hours [DEMO]',
    sampleTowns: 'Cheltenham, Gloucester, Stroud, Cirencester, Tewkesbury, Stow-on-the-Wold',
    completedDemo: '285 installs [DEMO]',
  },
  {
    id: 'oxfordshire',
    name: 'Oxfordshire',
    prefixes: ['OX'],
    hubDistance: '35 mins via A40 Corridor',
    surveyLeadTime: 'Within 4 working days [DEMO]',
    emergencyResponse: 'Under 4 hours [DEMO]',
    sampleTowns: 'Oxford, Witney, Banbury, Abingdon, Didcot, Chipping Norton, Bicester',
    completedDemo: '164 installs [DEMO]',
  },
  {
    id: 'warwickshire',
    name: 'Warwickshire',
    prefixes: ['CV'],
    hubDistance: '40 mins via M5 / A46',
    surveyLeadTime: 'Within 5 working days [DEMO]',
    emergencyResponse: 'Under 4 hours [DEMO]',
    sampleTowns: 'Stratford-upon-Avon, Leamington Spa, Warwick, Kenilworth, Rugby',
    completedDemo: '122 installs [DEMO]',
  },
  {
    id: 'worcestershire',
    name: 'Worcestershire',
    prefixes: ['WR'],
    hubDistance: '25 mins via M5 North',
    surveyLeadTime: 'Within 4 working days [DEMO]',
    emergencyResponse: 'Under 3 hours [DEMO]',
    sampleTowns: 'Worcester, Malvern, Evesham, Pershore, Droitwich Spa, Broadway',
    completedDemo: '104 installs [DEMO]',
  },
  {
    id: 'wiltshire',
    name: 'Wiltshire',
    prefixes: ['SN', 'BA'],
    hubDistance: '40 mins via A419 South',
    surveyLeadTime: 'Within 5 working days [DEMO]',
    emergencyResponse: 'Same-day priority [DEMO]',
    sampleTowns: 'Swindon, Marlborough, Malmesbury, Chippenham, Royal Wootton Bassett',
    completedDemo: '65 installs [DEMO]',
  },
];

export const SYSTEMS = [
  {
    id: 'air-source-heat-pump',
    specCode: 'SPEC 01',
    shortLabel: 'Air Source Heat Pumps',
    title: 'Air Source Heat Pump Retrofits (£7,500 BUS Eligible)',
    priceFromDemo: 'From £5,450 net after £7,500 BUS grant (0% VAT) [DEMO]',
    priceScopeDemo:
      'Indicative [DEMO] example: 8 kW R290 monobloc heat pump, 210 L stainless cylinder, weather-compensated controls, 4 upgraded Type 22 radiators, and MCS commissioning (£12,950 gross minus £7,500 BUS voucher, 0% HMRC VAT on energy-saving materials).',
    summary:
      'Engineered to MCS MIS 3005 room-by-room heat loss standards for Victorian, 1930s, and modern English homes. We size every radiator and primary pipe run before quoting so rooms stay at 21 C even during -3 C to -7 C cold spells.',
    specs: [
      { label: 'Ofgem BUS Grant', value: '£7,500 deducted upfront' },
      { label: 'Domestic VAT Rate', value: '0% VAT (HMRC ESM)' },
      { label: 'Target Design Flow', value: '35 C to 48 C' },
      { label: 'MCS 020 Sound Spec', value: '<= 42 dB(A) at 1m [DEMO]' },
    ],
    deliverables: [
      'Full MCS MIS 3005 room-by-room heat loss calculation and emitter schedule',
      'Ofgem Boiler Upgrade Scheme (£7,500) voucher application handled in-house',
      'Gas Safe legacy boiler removal plus NICEIC electrical supply and DNO filing',
      'Handover commissioning certificate and weather-curve walkthrough',
    ],
    offerId: 'uk_offer_ashp_bus',
  },
  {
    id: 'solar-pv-battery',
    specCode: 'SPEC 02',
    shortLabel: 'Solar PV & Battery',
    title: 'Solar PV Arrays & Hybrid Battery Storage',
    priceFromDemo: 'From £6,900 (0% VAT on domestic supply & install) [DEMO]',
    priceScopeDemo:
      'Indicative [DEMO] example: 4.4 kWp 10-panel all-black roof array, 5 kW hybrid inverter, 5.2 kWh LiFePO4 battery, bird proofing, scaffolding, and MCS / DNO G98 notification.',
    summary:
      'Pair daytime generation and off-peak Agile or Cosy-style smart tariffs directly with your heat pump hot-water cylinder to cut winter grid import.',
    specs: [
      { label: 'Domestic VAT Rate', value: '0% VAT (Solar + Battery)' },
      { label: 'Export Readiness', value: 'MCS Cert for SEG Tariff' },
      { label: 'Grid Filing', value: 'DNO G98 / G99 In-House' },
      { label: 'Battery Capacity', value: '5 kWh to 15 kWh modular' },
    ],
    deliverables: [
      'Roof wind-uplift, shading, and annual kWh yield report for your postcode',
      'MCS certificate required by UK energy suppliers for Smart Export Guarantee (SEG)',
      'Smart inverter time-of-use scheduling for winter off-peak battery charging',
    ],
    offerId: 'uk_offer_solar_battery',
  },
  {
    id: 'hydronics-emitters',
    specCode: 'SPEC 03',
    shortLabel: 'Underfloor & Radiators',
    title: 'Low-Temperature Radiators & Underfloor Hydraulics',
    priceFromDemo: 'From £2,950 (incl. 20% VAT standalone / 0% with HP) [DEMO]',
    priceScopeDemo:
      'Indicative [DEMO] example: 6 double-convector K2/K3 steel radiators, lockshield balancing, magnetic dirt separator, chemical flush, and 22mm primary spine upgrade.',
    summary:
      'Oversized emitters and unrestricted 22mm/28mm primary pipework let a heat pump operate at low flow temperatures, raising seasonal efficiency and reducing compressor wear.',
    specs: [
      { label: 'Design Delta-T', value: '5 K balanced circuits' },
      { label: 'Flow Check', value: 'Hydraulic & microbore audit' },
      { label: 'System Protection', value: 'Magnetic filter + inhibitor' },
      { label: 'Pipework Option', value: '15mm microbore remediation' },
    ],
    deliverables: [
      'Full inspection of existing 8mm/10mm microbore loops before heat pump installation',
      'Low-profile retrofit underfloor heating for kitchen-diner extensions',
      'Thermal imaging balance sign-off across all ground and first-floor rooms',
    ],
    offerId: 'uk_offer_hydronics',
  },
  {
    id: 'emergency-servicing',
    specCode: 'SPEC 04',
    shortLabel: '24/7 Breakdown & Service',
    title: 'Annual Heat Pump Servicing & 24/7 Emergency Callout',
    priceFromDemo: 'Annual service £185 incl. 20% VAT [DEMO]',
    priceScopeDemo:
      'Indicative [DEMO] example: 24-point annual heat pump inspection, glycol freeze-point test, strainer flush, expansion vessel recharge, and controller fault-history check.',
    summary:
      'Heating locked out or no hot water? Call our Gloucestershire dispatch desk directly for immediate engineer fault triage and stocked van callouts across GL, OX, CV, WR, and SN postcodes.',
    specs: [
      { label: '24/7 Breakdown Line', value: '01242 555 019 [DEMO]' },
      { label: 'GL / WR Response', value: 'Target under 3 hrs [DEMO]' },
      { label: 'Callout Pricing', value: 'Fixed fee stated upfront' },
      { label: 'Warranty Compliance', value: 'Annual service logbook' },
    ],
    deliverables: [
      'Direct phone diagnostics with a senior heating engineer prior to van dispatch',
      'Common circulation pumps, three-port diverter valves, and sensors carried on board',
      'Digital service record to maintain manufacturer compressor warranties',
    ],
    offerId: 'uk_offer_emergency_service',
  },
];

export const PROJECTS = [
  {
    id: 'cheltenham-1934-semi',
    specCode: 'CASE 01',
    title: '1934 Semi-Detached Mains Gas to Air Source Heat Pump',
    location: 'Charlton Kings, Cheltenham, Gloucestershire (GL53)',
    countyId: 'gloucestershire',
    systemType: 'Air Source Heat Pump',
    propertySummary: '142 m2 1930s cavity-wall semi with loft topped to 270mm [DEMO]',
    epcBefore: 'D (61)',
    epcAfter: 'B (84)',
    designFlowTemp: '43 C at -3 C [DEMO]',
    unitInstalled: '8 kW R290 Monobloc + 210 L Unvented Cylinder [DEMO]',
    installDuration: '4 working days [DEMO]',
    grantApplied: '£7,500 Ofgem BUS Grant + 0% VAT [DEMO]',
    beforeSlot: {
      code: '[BEFORE PHOTO: 19-year-old kitchen gas boiler & cramped airing cupboard, Charlton Kings]',
      alt: 'Before installation photo placeholder showing legacy mains gas boiler in Charlton Kings, Cheltenham',
    },
    afterSlot: {
      code: '[AFTER PHOTO: 8 kW R290 outdoor unit on concrete plinth & neat copper plant room, Cheltenham]',
      alt: 'After installation photo placeholder showing commissioned air source heat pump in Charlton Kings, Cheltenham',
    },
    engineeringNote:
      'Capped mains gas supply under Gas Safe rules, upgraded 5 upstairs single-panel radiators to K2 convectors, and passed MCS 020 sound assessment at 39 dB(A) at the boundary [DEMO].',
  },
  {
    id: 'witney-oxfordshire-oil',
    specCode: 'CASE 02',
    title: 'Rural Cotswold Stone Cottage Oil Boiler + 5.0 kWp Solar PV',
    location: 'Witney, Oxfordshire (OX28)',
    countyId: 'oxfordshire',
    systemType: 'Heat Pump + Solar PV',
    propertySummary: '176 m2 detached stone home switching off 1,800 L kerosene tank [DEMO]',
    epcBefore: 'E (48)',
    epcAfter: 'B (82)',
    designFlowTemp: '45 C at -3.5 C [DEMO]',
    unitInstalled: '11 kW Air Source Heat Pump + 5.0 kWp PV & 10 kWh Battery [DEMO]',
    installDuration: '5 working days [DEMO]',
    grantApplied: '£7,500 BUS Grant + 0% VAT Solar & Battery [DEMO]',
    beforeSlot: {
      code: '[BEFORE PHOTO: Bunded kerosene oil tank & external utility oil burner, Witney]',
      alt: 'Before installation photo placeholder showing kerosene oil tank and boiler in Witney, Oxfordshire',
    },
    afterSlot: {
      code: '[AFTER PHOTO: 11 kW heat pump, hybrid battery wall & slate-hook solar array, Witney]',
      alt: 'After installation photo placeholder showing heat pump and solar PV installation in Witney, Oxfordshire',
    },
    engineeringNote:
      'Cleared DNO G99 export application for 5 kW inverter prior to install. Re-piped 28mm copper primaries to support full ground-floor cast-iron and K3 radiator load [DEMO].',
  },
  {
    id: 'stratford-warwickshire-2002',
    specCode: 'CASE 03',
    title: '2002 Detached Home Microbore Remediation & Heat Pump',
    location: 'Stratford-upon-Avon, Warwickshire (CV37)',
    countyId: 'warwickshire',
    systemType: 'Air Source Heat Pump',
    propertySummary: '165 m2 4-bed detached with legacy 10mm plastic microbore drops [DEMO]',
    epcBefore: 'C (70)',
    epcAfter: 'A (92)',
    designFlowTemp: '40 C at -3 C [DEMO]',
    unitInstalled: '9 kW R290 Monobloc + 250 L Thermal Cylinder [DEMO]',
    installDuration: '5 working days [DEMO]',
    grantApplied: '£7,500 Ofgem BUS Grant [DEMO]',
    beforeSlot: {
      code: '[BEFORE PHOTO: Restricted 10mm manifold & regular boiler in garage, Stratford-upon-Avon]',
      alt: 'Before installation photo placeholder showing legacy garage boiler and microbore manifold in Stratford-upon-Avon',
    },
    afterSlot: {
      code: '[AFTER PHOTO: Re-piped 22mm primary header, low-loss filter & outdoor monobloc, CV37]',
      alt: 'After installation photo placeholder showing re-piped heat pump plant in Stratford-upon-Avon, Warwickshire',
    },
    engineeringNote:
      'Replaced high-resistance ground-floor drops with 15mm copper and balanced circuits to 5 K Delta-T so the compressor runs without short-cycling [DEMO].',
  },
  {
    id: 'malvern-worcestershire-hybrid',
    specCode: 'CASE 04',
    title: '1970s Bungalow Full Hydronic Upgrade + Battery Load Shift',
    location: 'Great Malvern, Worcestershire (WR14)',
    countyId: 'worcestershire',
    systemType: 'Heat Pump + Solar PV',
    propertySummary: '134 m2 hillside detached bungalow with open-plan rear extension [DEMO]',
    epcBefore: 'D (57)',
    epcAfter: 'B (86)',
    designFlowTemp: '38 C at -3 C [DEMO]',
    unitInstalled: '7 kW Air Source Heat Pump + 4.4 kWp PV & 5.2 kWh Battery [DEMO]',
    installDuration: '4 working days [DEMO]',
    grantApplied: '£7,500 BUS Grant + 0% VAT [DEMO]',
    beforeSlot: {
      code: '[BEFORE PHOTO: Ageing LPG boiler flue & uninsulated loft tank, Great Malvern]',
      alt: 'Before installation photo placeholder showing ageing LPG boiler in Great Malvern, Worcestershire',
    },
    afterSlot: {
      code: '[AFTER PHOTO: Quiet hillside heat pump mount & pre-plumbed garage cylinder, WR14]',
      alt: 'After installation photo placeholder showing commissioned heat pump and cylinder in Great Malvern, Worcestershire',
    },
    engineeringNote:
      'Removed redundant cold-water loft tanks to free up attic space and installed high-output aluminium emitters across bedrooms [DEMO].',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'gareth-whitaker',
    name: 'Gareth Whitaker [DEMO]',
    role: 'Principal Heat Pump & Hydronics Engineer',
    qualification: 'MCS Lead Designer · NVQ Level 3 Plumbing & Heating · REFCOM F-Gas [DEMO]',
    experience: '16 years residential heating in Gloucestershire & Oxfordshire [DEMO]',
    bio: 'Signs off every MCS MIS 3005 room-by-room heat loss calculation, hydraulic schematic, and final weather-compensation curve across our five-county patch [DEMO].',
    slotLabel: '[PHOTO: Gareth Whitaker, Principal Heat Pump Engineer: real portrait pending written UK GDPR consent]',
    altText: 'Principal Heat Pump and Hydronics Engineer, MCS Lead Designer and F-Gas certified',
  },
  {
    id: 'hannah-aldridge',
    name: 'Hannah Aldridge [DEMO]',
    role: 'BUS Grants & MCS Compliance Manager',
    qualification: 'MCS Quality Management · Ofgem BUS Portal Administrator [DEMO]',
    experience: '8 years UK domestic retrofit administration [DEMO]',
    bio: 'Manages Ofgem £7,500 Boiler Upgrade Scheme vouchers, EPC checks, and DNO G98/G99 electricity network notifications from initial survey to grant redemption [DEMO].',
    slotLabel: '[PHOTO: Hannah Aldridge, BUS Grants Manager: real portrait pending written UK GDPR consent]',
    altText: 'BUS Grants and MCS Compliance Manager, Ofgem BUS Portal Administrator',
  },
  {
    id: 'oliver-kemp',
    name: 'Oliver Kemp [DEMO]',
    role: 'Senior NICEIC Electrical & Solar PV Lead',
    qualification: 'NICEIC Qualifying Supervisor · 18th Edition BS 7671 · City & Guilds Solar PV [DEMO]',
    experience: '13 years domestic renewables & consumer unit upgrades [DEMO]',
    bio: 'Installs dedicated heat pump circuits, hybrid battery inverters, surge protection, and Part P building control notifications without external electrical delays [DEMO].',
    slotLabel: '[PHOTO: Oliver Kemp, Senior NICEIC Electrical Lead: real portrait pending written UK GDPR consent]',
    altText: 'Senior NICEIC Electrical and Solar PV Lead, 18th Edition BS 7671 qualified',
  },
  {
    id: 'priya-patel',
    name: 'Priya Patel [DEMO]',
    role: 'Heat Loss Surveyor & Acoustic Assessor',
    qualification: 'BEng Mechanical Engineering · MCS 020 Acoustic Calculation Specialist [DEMO]',
    experience: '7 years domestic thermal modelling & retrofit surveys [DEMO]',
    bio: 'Conducts full on-site room measurements, fabric U-value checks, and boundary decibel assessments so installations meet Permitted Development rules cleanly [DEMO].',
    slotLabel: '[PHOTO: Priya Patel, Heat Loss Surveyor: real portrait pending written UK GDPR consent]',
    altText: 'Heat Loss Surveyor and Acoustic Assessor, BEng Mechanical Engineering',
  },
  {
    id: 'callum-fletcher',
    name: 'Callum Fletcher [DEMO]',
    role: '24/7 Breakdown & Gas Safe Decommissioning Engineer',
    qualification: 'Gas Safe Registered · Unvented Hot Water G3 · Heat Pump Fault Diagnostics [DEMO]',
    experience: '14 years heating breakdown cover across the Severn Vale [DEMO]',
    bio: 'Handles safe legacy boiler disconnection during retrofits and leads our 24/7 rapid-response breakdown van covering heat pump lockouts and valve faults [DEMO].',
    slotLabel: '[PHOTO: Callum Fletcher, 24/7 Breakdown Engineer: real portrait pending written UK GDPR consent]',
    altText: '24/7 Breakdown and Gas Safe Decommissioning Engineer, Unvented G3 certified',
  },
  {
    id: 'benjamin-shaw',
    name: 'Benjamin Shaw [DEMO]',
    role: 'Lead Hydronic Pipework & Emitter Installer',
    qualification: 'NVQ Level 3 Heating & Ventilating · Unvented G3 [DEMO]',
    experience: '11 years low-temperature radiator & underfloor retrofits [DEMO]',
    bio: 'Leads neat copper plant-room fabrication, microbore pipework upgrades, and occupied-home emitter changeovers with full floor protection [DEMO].',
    slotLabel: '[PHOTO: Benjamin Shaw, Lead Hydronic Installer: real portrait pending written UK GDPR consent]',
    altText: 'Lead Hydronic Pipework and Emitter Installer, NVQ Level 3 Heating',
  },
];

export const REVIEWS_DEMO = [
  {
    id: 'uk-rev-1',
    initials: 'RH',
    author: 'Richard H. [DEMO]',
    location: 'Cheltenham, GL53',
    project: '8 kW R290 Heat Pump (£7,500 BUS) [DEMO]',
    rating: '5.0 / 5 [DEMO]',
    quote:
      'Priya measured every room and radiator before quoting, so there were no guesses. The £7,500 BUS grant was taken straight off our invoice and the copper pipework in the garage is spotless. [DEMO SAMPLE REVIEW]',
  },
  {
    id: 'uk-rev-2',
    initials: 'CL',
    author: 'Claire L. [DEMO]',
    location: 'Witney, OX28',
    project: '11 kW Heat Pump + 5 kWp Solar PV [DEMO]',
    rating: '5.0 / 5 [DEMO]',
    quote:
      'Having the Gas Safe, heat pump, and NICEIC electricians employed under one roof meant the whole oil-to-heat-pump and solar switch finished inside five days. [DEMO SAMPLE REVIEW]',
  },
  {
    id: 'uk-rev-3',
    initials: 'MT',
    author: 'Martin T. [DEMO]',
    location: 'Worcester, WR5',
    project: 'Emergency Heat Pump Fault Callout [DEMO]',
    rating: '5.0 / 5 [DEMO]',
    quote:
      'Our older heat pump tripped on a freezing Saturday morning. Callum talked us through the fault code on the phone and arrived with a replacement diverter actuator within three hours. [DEMO SAMPLE REVIEW]',
  },
];

export const FAQS = [
  {
    question: 'How does the £7,500 Boiler Upgrade Scheme (BUS) grant work in England?',
    answer:
      'As an MCS-certified installer, we apply to Ofgem for the £7,500 BUS voucher on your behalf and deduct the full £7,500 directly from your installation invoice. Your property in England or Wales needs a valid Energy Performance Certificate (EPC) issued within the last 10 years, and the heat pump must replace an eligible fossil-fuel or direct electric system.',
  },
  {
    question: 'Do domestic heat pump and solar battery installations really qualify for 0% VAT?',
    answer:
      'Yes. Under HMRC Energy-Saving Materials (ESM) relief in Great Britain, qualifying residential air source heat pump, solar PV, and battery storage installations carry 0% VAT. Standalone annual servicing or unrelated plumbing repairs are charged at the standard 20% UK VAT rate.',
  },
  {
    question: 'Will a heat pump work in a 1930s or stone house with existing radiators?',
    answer:
      'Yes, provided the system is sized using a full MCS MIS 3005 room-by-room heat loss calculation rather than rule-of-thumb guesses. Most homes keep existing pipework where sizing allows and upgrade only specific undersized single-panel radiators to larger K2 or K3 convectors.',
  },
  {
    question: 'Do I need planning permission for an air source heat pump in England?',
    answer:
      'Most domestic installations in England fall under Permitted Development rights provided the unit meets MCS 020 sound limits (42 dB(A) at the nearest neighbouring window/door) and standard placement rules. Listed buildings and certain conservation area elevations require local council consent, which we flag during the survey.',
  },
  {
    question: 'What is DNO G98 / G99 and do I need to contact my electricity network?',
    answer:
      'Your Distribution Network Operator (such as National Grid Electricity Distribution or SSEN) must be notified before connecting larger heat pumps or solar inverters. Our NICEIC electrical team handles the DNO application, fuse-rating check, and paperwork on your behalf.',
  },
  {
    question: 'What if my heat pump or heating stops working out of hours?',
    answer:
      'Call our 24/7 Cheltenham breakdown line (01242 555 019 [DEMO]). You speak straight to an engineer for fault-code triage, with fixed callout rates confirmed upfront before a van leaves our depot.',
  },
];

export function resolveCountyFromUkPostcode(rawPostcode) {
  const cleaned = String(rawPostcode || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (cleaned.length < 2) {
    return null;
  }
  const twoLetter = cleaned.slice(0, 2);
  return SERVICE_COUNTIES.find((county) => county.prefixes.includes(twoLetter)) || null;
}

export function formatUkPostcode(rawPostcode) {
  const cleaned = String(rawPostcode || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (cleaned.length < 5 || cleaned.length > 7) {
    return cleaned;
  }
  return `${cleaned.slice(0, -3)} ${cleaned.slice(-3)}`;
}
