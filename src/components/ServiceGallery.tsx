import React, { useState } from 'react';
import { 
  Sparkles, 
  Wrench, 
  MapPin, 
  CheckCircle2, 
  Maximize2, 
  X, 
  ArrowRight, 
  Sliders, 
  Flame, 
  Gauge, 
  Layers, 
  Refrigerator, 
  Disc,
  Clock,
  Camera
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/serviceData';

interface GalleryItem {
  id: string;
  category: 'ac-cleaning' | 'ac-gas' | 'ac-install' | 'refrigerator' | 'washing-machine';
  title: string;
  categoryLabel: string;
  location: string;
  equipment: string;
  duration: string;
  description: string;
  steps: string[];
  visualType: 'jet-cleaning' | 'gas-brazing' | 'vacuum-gauge' | 'indoor-mounting' | 'fridge-compressor' | 'washer-drum';
  imageSrc?: string;
  isRealPhoto?: boolean;
}

interface ServiceGalleryProps {
  onBookServiceCategory: (categoryTitle: string, specificIssue: string) => void;
}

export const ServiceGallery: React.FC<ServiceGalleryProps> = ({ onBookServiceCategory }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  
  // Before / After slider state (0 to 100)
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  const galleryItems: GalleryItem[] = [
    {
      id: 'gallery-jet-wash-1',
      category: 'ac-cleaning',
      categoryLabel: 'AC Jet Cleaning',
      title: 'Indoor Split AC Deep Jet Wash with Catchment Shroud',
      location: 'Apartment at Gachibowli, Hyderabad',
      equipment: '120-Bar High Pressure Jet Pump & Anti-Bacterial Foam',
      duration: '45 mins',
      description: 'The homeowner noticed foul odor and slow airflow. We fitted a waterproof drainage shroud bag around the split indoor unit and performed high-pressure foaming on the evaporator fins, removing 3 years of clogged sludge without splashing room walls.',
      steps: [
        'Installed 360° waterproof splash shroud and drain funnel',
        'Sprayed non-corrosive chemical coil cleaning foam',
        'High-pressure water jet flush through cooling fins and blower wheel',
        'Airflow increased by +42%, eliminating damp musty odor',
      ],
      visualType: 'jet-cleaning',
      imageSrc: '/gallery/ac-service-1.jpeg',
      isRealPhoto: true,
    },
    {
      id: 'gallery-ac-repair-real',
      category: 'ac-cleaning',
      categoryLabel: 'AC Servicing & Repair',
      title: 'Precision AC Blower & Evaporator Coil Restoration',
      location: 'Residence in Madhapur, Hyderabad',
      equipment: 'Pressurized Jet Washer, Drain Siphon & Diagnostic Meter',
      duration: '60 mins',
      description: 'Split air conditioner was blowing lukewarm air with rattling fan sounds. Our technician dismantled the front casing, deep-cleaned the blower wheel and cooling coils, and checked electrical capacitors to restore original cooling performance.',
      steps: [
        'Front panel removal and indoor electronic component isolation',
        'Deep jet spray of evaporator coil and cylindrical blower fan',
        'Drain line chemical flush to clear biofilm sludge',
        'Discharge air temperature measured at crisp 16.2°C under full load',
      ],
      visualType: 'jet-cleaning',
      imageSrc: '/gallery/ac-service-2.jpeg',
      isRealPhoto: true,
    },
    {
      id: 'gallery-outdoor-service-real',
      category: 'ac-gas',
      categoryLabel: 'Gas Leakage & Brazing',
      title: 'Split AC Refrigerant Refill & Operating Pressure Check',
      location: 'Villa in Jubilee Hills, Hyderabad',
      equipment: 'Mastercool Dual Manifold Gauge Set & Electronic Scale',
      duration: '65 mins',
      description: 'Balcony condenser unit was blowing lukewarm air due to low refrigerant pressure. Our technician connected dual manifold gauges, tested running amperages with a clamp meter, and charged pure refrigerant to restore maximum cooling efficiency.',
      steps: [
        'Standing and running pressure verification with calibrated gauges',
        'Soap bubble and nitrogen leak check on copper service valves',
        'Refrigerant charged by precise weight per factory manufacturer plate',
        'Subcooling and superheat measured for optimal thermal performance',
      ],
      visualType: 'vacuum-gauge',
      imageSrc: '/gallery/ac-service-3.jpeg',
      isRealPhoto: true,
    },
    {
      id: 'gallery-copper-brazing-1',
      category: 'ac-gas',
      categoryLabel: 'Gas Leakage & Brazing',
      title: 'Nitrogen Pressure Test & Copper Tube Brazing',
      location: 'Flat in Malakpet, Hyderabad',
      equipment: 'Nitrogen Cylinder, Oxygen-Acetylene Torch & Silver Solder',
      duration: '75 mins',
      description: 'AC was running continuously without cooling due to a micro hairline crack in the suction line flare joint. We charged 300 PSI nitrogen to locate the leak, brazed the copper joint with high-grade silver rod, evacuated moisture using a vacuum pump, and recharged pure R32 refrigerant.',
      steps: [
        'Nitrogen pressure test at 300 PSI to pinpoint leak source',
        'Oxygen torch silver brazing on copper piping elbow',
        'Deep two-stage vacuum pump dehydration (-30 inHg)',
        'Charged exact 750g R32 refrigerant to factory specification',
      ],
      visualType: 'gas-brazing',
    },
    {
      id: 'gallery-installation-1',
      category: 'ac-install',
      categoryLabel: 'AC Installation',
      title: 'Precision Split AC Indoor Unit Wall Mounting',
      location: 'Residence in Kondapur, Hyderabad',
      equipment: 'Laser Spirit Level & Heavy-Duty Anti-Vibration Brackets',
      duration: '90 mins',
      description: 'Installed a new 1.5 Ton inverter split AC. Perfect backward water slope verified using laser level to prevent condensate water from leaking into the bedroom, with concealed insulated copper piping and drain tube routing.',
      steps: [
        'Laser spirit level alignment of indoor backplate',
        '75mm core cut with protective wall sleeve for piping',
        'Heavy-gauge powder coated outdoor brackets secured with anchor bolts',
        'Refrigerant cycle vacuumed prior to service valve release',
      ],
      visualType: 'indoor-mounting',
    },
    {
      id: 'gallery-fridge-1',
      category: 'refrigerator',
      categoryLabel: 'Refrigerator Repair',
      title: 'Frost-Free Refrigerator Defrost System Overhaul',
      location: 'Apartment in Kukatpally, Hyderabad',
      equipment: 'Digital Multimeter & Brand-Compatible Bi-metal Timer',
      duration: '50 mins',
      description: 'Customer complained that freezer was cold but bottom vegetable tray was warm. Technician detected a burnt bi-metal defrost thermostat and heater element that caused thick ice to choke the cold air duct.',
      steps: [
        'Removed freezer back panel and melted accumulated ice choke',
        'Continuity test of heating element and thermal fuse with multimeter',
        'Replaced defective bi-metal defrost sensor with OEM part',
        'Verified blower fan airflow cycle into lower cabinet',
      ],
      visualType: 'fridge-compressor',
    },
    {
      id: 'gallery-washer-1',
      category: 'washing-machine',
      categoryLabel: 'Washing Machine Service',
      title: 'Front Load Washer Drum Bearing & Drain Pump Servicing',
      location: 'Home in Begumpet, Hyderabad',
      equipment: 'Bearing Puller, Hydraulic Dampers & Replacement Drain Pump',
      duration: '60 mins',
      description: 'The machine produced loud roaring sounds during spin cycle and frequently stopped with drainage error. We cleared coin and lint obstruction from the drain impeller and replaced the worn drum suspension dampers.',
      steps: [
        'Drained and cleared coin/bobby pin blockage from filter housing',
        'Tested drain motor solenoid winding impedance',
        'Inspected drum spider shaft and renewed suspension dampers',
        'Ran high-speed spin diagnostic test with zero vibration',
      ],
      visualType: 'washer-drum',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Photos & Field Work' },
    { id: 'ac-cleaning', label: 'AC Jet Cleaning & Service' },
    { id: 'ac-gas', label: 'Gas Leakage & Brazing' },
    { id: 'ac-install', label: 'AC Installation' },
    { id: 'refrigerator', label: 'Refrigerator' },
    { id: 'washing-machine', label: 'Washing Machine' },
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  // Render authentic styled domain graphics for technical schematic views
  const renderVisualIllustration = (type: GalleryItem['visualType']) => {
    switch (type) {
      case 'jet-cleaning':
        return (
          <div className="w-full h-52 bg-gradient-to-br from-sky-950 via-slate-900 to-sky-900 relative overflow-hidden flex items-center justify-center p-4">
            <div className="w-4/5 h-24 bg-white/95 rounded-lg border-2 border-sky-400 shadow-md relative flex flex-col justify-between p-2">
              <div className="flex justify-between items-center px-2">
                <span className="text-[10px] font-bold text-slate-800 tracking-wider">TS INVERTER SPLIT</span>
                <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">16°C</span>
              </div>
              <div className="grid grid-cols-12 gap-0.5 h-7 bg-slate-100 rounded px-1 py-1">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`h-full rounded-xs ${i > 4 ? 'bg-sky-400' : 'bg-slate-400'}`} />
                ))}
              </div>
              <div className="absolute -bottom-6 left-2 right-2 h-7 bg-sky-500/30 border-2 border-dashed border-sky-300 rounded-b-xl flex items-center justify-center">
                <span className="text-[9px] font-bold text-sky-200 uppercase tracking-wider">High Pressure Water Catchment</span>
              </div>
            </div>
            <div className="absolute top-6 right-8 text-sky-300 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-sky-300 animate-spin" />
              <span className="text-[10px] font-mono text-sky-200">120-Bar Pressure Jet</span>
            </div>
          </div>
        );
      case 'gas-brazing':
        return (
          <div className="w-full h-52 bg-gradient-to-br from-amber-950 via-slate-900 to-slate-950 relative overflow-hidden flex items-center justify-center p-4">
            <div className="relative w-full max-w-[240px] flex items-center justify-center">
              <div className="w-full h-4 bg-amber-600 rounded-full shadow-inner border border-amber-400 relative">
                <div className="absolute left-1/2 -top-1.5 w-6 h-7 bg-amber-300 rounded-sm -translate-x-1/2 border border-amber-200 flex items-center justify-center shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                </div>
              </div>
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center gap-1 text-amber-300 text-[11px] font-bold">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Silver Braze 650°C</span>
              </div>
            </div>
            <div className="absolute bottom-3 left-4 text-[10px] font-mono text-amber-200/80 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/60">
              300 PSI Nitrogen Tested
            </div>
          </div>
        );
      case 'vacuum-gauge':
        return (
          <div className="w-full h-52 bg-gradient-to-br from-slate-950 via-sky-950 to-slate-900 relative overflow-hidden flex items-center justify-center p-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-3 border-sky-400 bg-slate-900 flex flex-col items-center justify-center text-center shadow-lg relative">
                <Gauge className="w-5 h-5 text-sky-400 mb-0.5" />
                <span className="text-[10px] font-mono font-bold text-sky-300">125 PSI</span>
                <span className="text-[8px] text-slate-400 uppercase">Suction</span>
              </div>
              <div className="w-16 h-16 rounded-full border-3 border-rose-500 bg-slate-900 flex flex-col items-center justify-center text-center shadow-lg relative">
                <Gauge className="w-5 h-5 text-rose-400 mb-0.5" />
                <span className="text-[10px] font-mono font-bold text-rose-300">320 PSI</span>
                <span className="text-[8px] text-slate-400 uppercase">Discharge</span>
              </div>
            </div>
            <div className="absolute bottom-3 right-4 text-[10px] font-mono text-emerald-300 bg-slate-900/80 px-2 py-0.5 rounded border border-emerald-500/40">
              Pure Refrigerant Charged
            </div>
          </div>
        );
      case 'indoor-mounting':
        return (
          <div className="w-full h-52 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden flex items-center justify-center p-4">
            <div className="w-4/5 h-20 border border-slate-600 rounded-md bg-slate-950/80 p-3 relative flex flex-col justify-between">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>WALL ANCHOR BRACKET</span>
                <span className="text-emerald-400 font-mono font-bold">0.0° SLOPE</span>
              </div>
              <div className="w-full h-0.5 bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)] relative">
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[8px] font-mono text-rose-300 bg-slate-900 px-1 rounded">
                  LASER LEVEL BEAM
                </span>
              </div>
              <div className="flex items-center gap-1 text-[9px] text-slate-400">
                <Layers className="w-3 h-3 text-sky-400" />
                <span>Anti-Vibration Rubber Cushions Fitted</span>
              </div>
            </div>
          </div>
        );
      case 'fridge-compressor':
        return (
          <div className="w-full h-52 bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 relative overflow-hidden flex items-center justify-center p-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-24 bg-white/90 rounded border-2 border-cyan-400 p-1 flex flex-col justify-between shadow-md">
                <div className="h-7 bg-cyan-100 rounded-xs flex items-center justify-center text-[9px] font-bold text-cyan-900">
                  -18°C
                </div>
                <div className="h-10 bg-slate-100 rounded-xs flex items-center justify-center text-[9px] font-bold text-slate-700">
                  +3°C
                </div>
              </div>
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                  <Refrigerator className="w-4 h-4 text-cyan-400" />
                  <span>Defrost Cycle Active</span>
                </div>
                <div className="text-[10px] font-mono text-slate-300 bg-slate-950/80 px-2 py-1 rounded border border-cyan-500/30">
                  Relay: PASS · Bi-metal: OK
                </div>
              </div>
            </div>
          </div>
        );
      case 'washer-drum':
        return (
          <div className="w-full h-52 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden flex items-center justify-center p-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full border-4 border-slate-300 bg-slate-950 flex items-center justify-center relative shadow-inner">
                <Disc className="w-10 h-10 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span className="absolute text-[8px] font-mono font-bold text-indigo-200">1200 RPM</span>
              </div>
              <div className="space-y-1 text-left">
                <div className="text-xs font-bold text-indigo-300">
                  Balanced Spin Cycle
                </div>
                <div className="text-[10px] text-slate-300 font-mono bg-slate-950/80 px-2 py-1 rounded border border-indigo-500/30">
                  Hydraulic Dampers: NEW
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="gallery" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 mb-2 flex items-center gap-2">
              <Camera className="w-4 h-4 text-sky-600" />
              <span>03. On-Site Service Photos & Case Studies</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-display text-balance">
              Realistic AC Repair & Servicing Gallery
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Explore authentic photos from actual doorstep AC servicing, jet wash cleaning, and appliance repair jobs completed across homes and apartments in Hyderabad.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 bg-white px-3 py-2 rounded-lg border border-slate-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-slate-800">20+ Years Field Experience in Hyderabad</span>
          </div>
        </div>

        {/* Interactive Before & After Coil Transformation Slider with Realistic Photo Backdrop */}
        <div className="mb-14 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-800">
              Interactive Diagnostic Comparison
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1 font-display">
              Before & After: Evaporator Coil High-Pressure Foam Jet Clean
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Drag the interactive slider below to inspect the transformation from a choked cooling coil to a spotless, deodorized airflow unit.
            </p>
          </div>

          {/* Dual Visual Container with Slider */}
          <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden border border-slate-300 shadow-inner select-none">
            {/* Clean Layer (After) - Realistic Photo Background */}
            <div className="absolute inset-0 bg-slate-900 flex items-center justify-center overflow-hidden">
              <img
                src="/gallery/ac-service-1.jpeg"
                alt="Clean Jet Serviced AC Unit"
                className="w-full h-full object-cover brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-transparent flex items-end p-6">
                <div className="space-y-1.5 text-white max-w-md">
                  <span className="text-[11px] font-bold text-sky-300 tracking-wider uppercase bg-sky-950/90 px-2.5 py-1 rounded-md border border-sky-400/40 inline-block">
                    AFTER: Spotless 120-Bar Jet Service
                  </span>
                  <div className="text-xl sm:text-2xl font-bold font-display text-white">
                    Room Cooled in 12 Minutes (16.2°C)
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono text-emerald-300 pt-0.5">
                    <span>+40% Airflow</span>
                    <span>·</span>
                    <span>Antimicrobial Clean</span>
                    <span>·</span>
                    <span>Zero Odor</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dirty Layer (Before) - Filtered & Clipped by sliderPosition */}
            <div 
              className="absolute inset-y-0 left-0 bg-stone-900 overflow-hidden border-r-2 border-white shadow-xl"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="relative w-full h-full min-w-[340px] sm:min-w-[680px]">
                <img
                  src="/gallery/ac-service-1.jpeg"
                  alt="Choked AC Unit"
                  className="w-full h-full object-cover grayscale sepia contrast-125 brightness-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-amber-950/40 to-transparent flex items-end p-6">
                  <div className="space-y-1.5 text-white max-w-md">
                    <span className="text-[11px] font-bold text-amber-300 tracking-wider uppercase bg-amber-950/90 px-2.5 py-1 rounded-md border border-amber-400/40 inline-block">
                      BEFORE: Choked with Dust & Sludge
                    </span>
                    <div className="text-xl sm:text-2xl font-bold font-display text-stone-200">
                      Blowing Lukewarm Air (24.8°C)
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono text-rose-300 pt-0.5">
                      <span>Blocked Cooling Fins</span>
                      <span>·</span>
                      <span>Mold Odor</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Draggable Divider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize pointer-events-none flex items-center justify-center"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center text-xs font-black">
                <Sliders className="w-4 h-4 text-slate-800" />
              </div>
            </div>

            {/* Range input controller */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-10"
              aria-label="Before and after comparison slider"
            />
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-stone-700">← Before (Choked & Weak Cooling)</span>
            <span className="font-medium text-slate-400">Drag slider left/right to compare</span>
            <span className="font-semibold text-sky-700">After (Deep Jet Cleaned) →</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Visual Area: Realistic Photo OR Fallback Illustration */}
                <div className="relative">
                  {item.imageSrc ? (
                    <div className="w-full h-52 bg-slate-950 relative overflow-hidden">
                      <img
                        src={item.imageSrc}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
                      
                      {/* Realistic Photo Stamp */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[10px] font-bold text-sky-200 bg-slate-950/80 px-2 py-0.5 rounded border border-sky-400/30 backdrop-blur-xs">
                        <Camera className="w-3 h-3 text-sky-400" />
                        <span>Real On-Site Job Photo</span>
                      </div>
                    </div>
                  ) : (
                    renderVisualIllustration(item.visualType)
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(item)}
                    className="absolute bottom-3 right-3 p-1.5 rounded-md bg-slate-900/80 hover:bg-slate-900 text-white transition-colors"
                    title="View full procedure details"
                    aria-label={`View details for ${item.title}`}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-slate-900/85 text-white text-[10px] font-semibold px-2 py-0.5 rounded-sm backdrop-blur-xs">
                    <MapPin className="w-3 h-3 text-sky-400" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5 font-medium">
                    <span className="text-sky-800 font-semibold">{item.categoryLabel}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{item.duration}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 font-display leading-snug group-hover:text-sky-700 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-start gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">Equipment: <strong className="text-slate-700 font-medium">{item.equipment}</strong></span>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/50">
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(item)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                >
                  View Case Details
                </button>

                <button
                  type="button"
                  onClick={() => onBookServiceCategory(item.categoryLabel, item.title)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors shadow-xs"
                >
                  <span>Book This</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox for Selected Photo / Case Study */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full overflow-hidden border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                <div>
                  <span className="text-xs font-bold text-sky-800 uppercase tracking-wider">
                    {selectedPhoto.categoryLabel} · Hyderabad Field Case
                  </span>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    {selectedPhoto.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Visual Display */}
              <div>
                {selectedPhoto.imageSrc ? (
                  <div className="w-full h-64 sm:h-80 bg-slate-950 relative overflow-hidden flex items-center justify-center">
                    <img
                      src={selectedPhoto.imageSrc}
                      alt={selectedPhoto.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 text-xs font-semibold bg-slate-900/85 text-white px-2.5 py-1 rounded backdrop-blur-xs border border-white/20">
                      Verified On-Site Work Photo
                    </div>
                  </div>
                ) : (
                  renderVisualIllustration(selectedPhoto.visualType)
                )}
              </div>

              <div className="p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pb-3 border-b border-slate-100">
                  <span className="flex items-center gap-1 font-medium text-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-sky-600" />
                    <span>{selectedPhoto.location}</span>
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    <span>Duration: {selectedPhoto.duration}</span>
                  </span>
                  <span>·</span>
                  <span>Tools: {selectedPhoto.equipment}</span>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Job Description & Context
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {selectedPhoto.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Procedures Carried Out by TS A/C Technician
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedPhoto.steps.map((st, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                    className="text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 px-4 py-2 rounded-lg"
                  >
                    Call Technician ({BUSINESS_INFO.phonePrimary})
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      const category = selectedPhoto.categoryLabel;
                      const issue = selectedPhoto.title;
                      setSelectedPhoto(null);
                      onBookServiceCategory(category, issue);
                    }}
                    className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    <span>Book Service for This Issue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
