import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import DownArrow from '../../../public/assets/icons/navbar_icons/DownArrow';


const RangeSlider = ({
  min,
  max,
  minVal,
  maxVal,
  onMinChange,
  onMaxChange,
  formatLabel,
}) => {
  const trackRef = useRef(null);
  const dragging = useRef(null);

  const pct = useCallback(
    (v) => ((v - min) / (max - min)) * 100,
    [min, max]
  );

  const valueFromEvent = useCallback(
    (clientX) => {
      if (!trackRef.current) return 0;
      const rect = trackRef.current.getBoundingClientRect();
      const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
      return Math.round(min + ratio * (max - min));
    },
    [min, max]
  );

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const val = valueFromEvent(clientX);
      if (dragging.current === 'min') {
        onMinChange(Math.min(val, maxVal - 1));
      } else {
        onMaxChange(Math.max(val, minVal + 1));
      }
    };
    const onUp = () => { dragging.current = null; };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
    };
  }, [valueFromEvent, minVal, maxVal, onMinChange, onMaxChange]);

  const startDrag = (handle) => (e) => {
    e.preventDefault();
    dragging.current = handle;
  };

  const fmt = formatLabel ?? String;

  return (
    <div>
      <div className="flex items-center gap-1.25 mb-4">
        <div className="flex-1 bg-base-400 border border-base-200 roundedxl py-2.5 px-3.75 text-start text-base font-medium text-accent leading-[160%] tracking-[0px]">
          {fmt(minVal)}
        </div>
        <span className="text-neutral text-lg leading-none select-none">—</span>
        <div className="flex-1 bg-base-400 border border-base-200 roundedxl py-2.5 px-3.75 text-start text-base font-medium text-accent leading-[160%] tracking-[0px]">
          {fmt(maxVal)}
        </div>
      </div>

      <div
        ref={trackRef}
        className="relative h-[5px] rounded21 bg-gray-100 cursor-pointer select-none"
      >
        <div
          className="absolute h-full rounded21 bg-primary"
          style={{ left: `${pct(minVal)}%`, right: `${100 - pct(maxVal)}%` }}
        />

        <div
          onMouseDown={startDrag('min')}
          onTouchStart={startDrag('min')}
          className="absolute top-1/2 -translate-y-1/2 w-[17px] h-[17px] rounded-full bg-primary border-2 border-base-100 cursor-grab active:cursor-grabbing z-10"
          style={{ left: `calc(${pct(minVal)}% - 9px)` }}
        />

        <div
          onMouseDown={startDrag('max')}
          onTouchStart={startDrag('max')}
         className="absolute top-1/2 -translate-y-1/2 w-[17px] h-[17px] rounded-full bg-primary border-2 border-base-100 cursor-grab active:cursor-grabbing z-10"
          style={{ left: `calc(${pct(maxVal)}% - 9px)` }}
        />
      </div>
    </div>
  );
};


const Checkbox = ({ checked, onChange, label }) => (
  <label className="flex items-center gap-[10px] cursor-pointer group">
    <div
      onClick={onChange}
      className={`w-[18px] h-[18px] flex-shrink-0 rounded-[4px] border-2 flex items-center justify-center transition-colors
        ${checked ? 'bg-[#006BFF] border-[#006BFF]' : 'bg-white border-gray-300 group-hover:border-[#006BFF]'}`}
    >
      {checked && (
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4L3.8 7L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
    <span className={`text-[14px] font-medium transition-colors ${checked ? 'text-[#001D3D]' : 'text-gray-500 group-hover:text-[#001D3D]'}`}>
      {label}
    </span>
  </label>
);

// ─── Custom Select ────────────────────────────────────────────────────────────
const Select = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const close = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div className="relative w-full" ref={dropRef}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center cursor-pointer bg-base-400 border border-base-200 roundedxl py-2.5 px-4"
      >
        <span className="text-base font-medium text-neutral leading-[160%]">{value}</span>
        {/* Arrow invisible when menu is open */}
        <div className={`transition-all duration-200 ${isOpen ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}>
          <DownArrow width={8} height={4} fill='#4B5563' />
        </div>
      </div>

      {isOpen && (
        <ul className="absolute z-50 w-full mt-1 bg-white border border-base-200 roundedxl shadow-xl max-h-60 overflow-auto py-2">
          {options.map((opt) => (
            <li
              key={opt}
              onClick={() => { onChange(opt); setIsOpen(false); }}
              className={`px-4 py-2 text-sm cursor-pointer hover:bg-base-400 transition-colors ${value === opt ? 'text-primary font-bold' : 'text-neutral'}`}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// ─── Simple UI Helpers ────────────────────────────────────────────────────────
const Divider = () => <hr className="border-base-200" />;
const SectionLabel = ({ children }) => (
  <h3 className="text-base leading-[160%] tracking-[0px] font-bold text-accent mb-2.5 ">{children}</h3>
);

// ─── Main FilterSidebar ───────────────────────────────────────────────────────
const FilterSidebar = () => {
  const [selectedProperties, setSelectedProperties] = useState(new Set(['House']));
  const [selectedListings, setSelectedListings] = useState(new Set(['For Sale']));
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(637500);
  const [beds, setBeds] = useState('Any Beds');
  const [baths, setBaths] = useState('Any Baths');
  const [sizeMin, setSizeMin] = useState(0);
  const [sizeMax, setSizeMax] = useState(2200);
  const [location, setLocation] = useState('Any City');
  const [showMoreAmenities, setShowMoreAmenities] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState(new Set(['Pool']));

  const propertyTypes = ['House', 'Apartment', 'Condo', 'Townhouse', 'Studio', 'Villa', 'Duplex'];
  const listingTypes = ['For Sale', 'For Rent', 'Featured', 'Open House'];
  const bedOptions = ['Any Beds', '1 Bed', '2 Beds', '3 Beds', '4 Beds', '5+ Beds'];
  const bathOptions = ['Any Baths', '1 Bath', '2 Baths', '3 Baths', '4+ Baths'];
  const cities = ['Any City', 'Los Angeles', 'Beverly Hills', 'Santa Monica', 'Malibu', 'Pasadena', 'Burbank'];
  const allAmenities = ['Pool', 'Garage', 'Garden', 'Balcony', 'Gym', 'Pet Friendly', 'Furnished', 'Parking', 'Security', 'Elevator'];
  
  const visibleCount = 7;
  const visibleAmenities = showMoreAmenities ? allAmenities : allAmenities.slice(0, visibleCount);

  const toggle = (set, item) => {
    const next = new Set(set);
    next.has(item) ? next.delete(item) : next.add(item);
    return next;
  };

  const handleReset = () => {
    setSelectedProperties(new Set(['House']));
    setSelectedListings(new Set(['For Sale']));
    setPriceMin(0);
    setPriceMax(637500);
    setBeds('Any Beds');
    setBaths('Any Baths');
    setSizeMin(0);
    setSizeMax(2200);
    setLocation('Any City');
    setSelectedAmenities(new Set(['Pool']));
    setShowMoreAmenities(false);
  };

  return (
    <div className="w-full bg-base-400 p-3.75 rounded-3xl border-[1px] border-base-200">
      <div className="bg-white rounded14 p-7.5 flex flex-col justify-between gap-7.5">
        <h2 className="text21 font-bold text-secondary leading-[100%] tracking-[-2%] pb-2.5 border-b border-base-200 leading-tight max-w-[317px]">
          Find Your Perfect Match
        </h2>

        <div className="">
          <SectionLabel >Keywords</SectionLabel>
          <input
            type="text"
            placeholder='e.g., "Beverly Hills pool villa"'
            className="w-full bg-base-400 border border-base-200 roundedxl py-2.5 px-3.75 text-base text-neutral placeholder:text-neutral outline-none"
          />
        </div>

        <Divider/>

        <div className="">
          <SectionLabel >Property Type</SectionLabel>
          <div className="space-y-[10px]">
            {propertyTypes.map(type => (
              <Checkbox
                key={type}
                checked={selectedProperties.has(type)}
                onChange={() => setSelectedProperties(toggle(selectedProperties, type))}
                label={type}
              />
            ))}
          </div>
        </div>

        <Divider />

        <div className="">
          <SectionLabel >Listing Type</SectionLabel>
          <div className="space-y-[10px]">
            {listingTypes.map(type => (
              <Checkbox
                key={type}
                checked={selectedListings.has(type)}
                onChange={() => setSelectedListings(toggle(selectedListings, type))}
                label={type}
              />
            ))}
          </div>
        </div>

        <Divider />

        <div className="">
          <SectionLabel>Price Range</SectionLabel>
          <RangeSlider
            min={0}
            max={850000}
            minVal={priceMin}
            maxVal={priceMax}
            onMinChange={setPriceMin}
            onMaxChange={setPriceMax}
            formatLabel={v => `$${v.toLocaleString()}`}
          />
        </div>

        <Divider />

        <div className="">
          <SectionLabel>Bedrooms & Bathrooms</SectionLabel>
          <div className="flex gap-4">
            <Select options={bedOptions} value={beds} onChange={setBeds} />
            <Select options={bathOptions} value={baths} onChange={setBaths} />
          </div>
        </div>

        <Divider />

        <div className="">
          <SectionLabel>Size Range</SectionLabel>
          <RangeSlider
            min={0}
            max={5000}
            minVal={sizeMin}
            maxVal={sizeMax}
            onMinChange={setSizeMin}
            onMaxChange={setSizeMax}
            formatLabel={v => `${v.toLocaleString()} sqft`}
          />
        </div>

        <Divider />

        <div className="">
          <SectionLabel>Location</SectionLabel>
          <Select options={cities} value={location} onChange={setLocation} />
        </div>

        <Divider />

        <div className="">
          <SectionLabel>Amenities</SectionLabel>
          <div className="space-y-[10px]">
            {visibleAmenities.map(amenity => (
              <Checkbox
                key={amenity}
                checked={selectedAmenities.has(amenity)}
                onChange={() => setSelectedAmenities(toggle(selectedAmenities, amenity))}
                label={amenity}
              />
            ))}
          </div>

          <button
            onClick={() => setShowMoreAmenities(!showMoreAmenities)}
            className="flex items-center gap-[6px] mt-4 text-[14px] font-semibold text-[#001D3D] hover:text-[#006BFF] transition-colors group"
          >
            <div className="w-[18px] h-[18px] rounded-full border-2 border-[#001D3D] group-hover:border-[#006BFF] flex items-center justify-center transition-colors flex-shrink-0">
              <Plus
                className="w-[10px] h-[10px] transition-transform"
                style={{ transform: showMoreAmenities ? 'rotate(45deg)' : 'rotate(0deg)' }}
              />
            </div>
            <span>{showMoreAmenities ? 'Show less' : 'Show more'}</span>
          </button>
        </div>

        <div className="flex gap-5">
          <button
            onClick={handleReset}
            className="whitespace-nowrap flex-1 py-3.75  w-full border border-base-200 roundedxl text-lg font-bold text-neutral bg-base-100b"
          >
            Reset
          </button>
          <button className="whitespace-nowrap flex-1 py-3.75  w-full bg-primary text-base-100 roundedxl text-lg font-bold leading-[109%] tracking-[-1%]">
            Apply Filter
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;