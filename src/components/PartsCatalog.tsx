import React, { useState } from 'react';
import { SPARE_PARTS_INVENTORY, SparePart } from '../data';
import { Search, CheckCircle2, AlertTriangle, PhoneCall, HelpCircle } from 'lucide-react';

interface PartsCatalogProps {
  onInquirePart: (partName: string, partNumber: string) => void;
}

export default function PartsCatalog({ onInquirePart }: PartsCatalogProps) {
  const [searchTerm, setSearchString] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [brand, setBrand] = useState<string>('All');

  const categories = ['All', 'Engine', 'Transmission', 'Braking', 'Electrical', 'Filters', 'Accessories'];
  const brands = ['All', 'Honda', 'Yamaha', 'Suzuki', 'TVS', 'Hero', 'Royal Enfield'];

  const filteredParts = SPARE_PARTS_INVENTORY.filter(part => {
    const matchesSearch = 
      part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part.compatibility.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part.partNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || part.category === category;
    const matchesBrand = brand === 'All' || part.brand.toLowerCase() === brand.toLowerCase();

    return matchesSearch && matchesCategory && matchesBrand;
  });

  return (
    <div className="bg-surface py-16" id="parts-section">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
          <div>
            <h3 className="font-headline-lg text-headline-lg text-primary font-bold">Search Live Stock Inventory</h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mt-2">
              Browse genuine replacement accessories. Filter by brand and category to check active availability and catalog numbers.
            </p>
          </div>
          {/* Quick Wholesale Helpline */}
          <div className="bg-primary/5 border border-outline-variant p-4 rounded-sm flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary text-[32px]">support_agent</span>
            <div>
              <p className="font-label-bold text-label-sm text-on-surface-variant uppercase">Wholesale Inquiry</p>
              <a href="tel:8088721272" className="font-headline-md text-headline-md text-primary font-bold hover:underline">
                80887 21272
              </a>
            </div>
          </div>
        </div>

        {/* Filter controls */}
        <div className="bg-surface-container p-6 rounded-sm border border-outline space-y-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Input */}
            <div className="relative">
              <span className="absolute left-3 top-3 text-on-surface-variant">
                <Search className="w-5 h-5" />
              </span>
              <input 
                type="text"
                placeholder="Search by part name, model, part no..."
                value={searchTerm}
                onChange={(e) => setSearchString(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-surface border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold text-primary"
              />
            </div>

            {/* Category selection */}
            <div>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-surface border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold text-primary"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat} className="bg-surface text-primary">Category: {cat}</option>
                ))}
              </select>
            </div>

            {/* Brand selection */}
            <div>
              <select 
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-4 py-2.5 bg-surface border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold text-primary"
              >
                {brands.map(brd => (
                  <option key={brd} value={brd} className="bg-surface text-primary">Brand Focus: {brd}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick tags bar for rapid search info */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="text-label-sm font-bold text-on-surface-variant self-center mr-2">Quick categories:</span>
            {categories.slice(1).map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 text-xs rounded-full font-label-bold border transition-all cursor-pointer ${
                  category === cat 
                    ? 'bg-secondary border-secondary text-black font-bold' 
                    : 'bg-surface border-outline text-on-surface-variant hover:border-secondary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Inventory Cards grid */}
        {filteredParts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredParts.map((part) => (
              <div 
                key={part.id} 
                className="bg-surface-container border border-outline rounded-sm p-5 hover:border-secondary transition-all flex flex-col justify-between hover:shadow-lg group"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <span className="text-xs bg-secondary/10 text-secondary border border-secondary/25 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wide">
                      {part.category}
                    </span>
                    <span className="font-mono text-[10px] text-on-surface-variant uppercase bg-surface px-2 py-0.5 rounded-sm font-semibold">
                      {part.partNumber}
                    </span>
                  </div>

                  <h4 className="font-headline-md text-body-lg text-primary font-bold mb-1 line-clamp-1 group-hover:text-secondary transition-colors">{part.name}</h4>
                  <p className="text-label-sm font-bold text-on-surface-variant">Vehicle Brand: {part.brand}</p>
                  
                  {/* Fitments */}
                  <p className="text-xs text-on-surface-variant/80 font-medium mt-1 leading-relaxed">
                    <strong>Compatible fitment:</strong> {part.compatibility}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline/30 mt-4">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex flex-col">
                      <span className="text-xs text-on-surface-variant font-semibold">Wholesale Price</span>
                      <span className="font-headline-md text-headline-md text-secondary font-bold">₹{part.price}/-</span>
                    </div>

                    {/* Stock indicator badge */}
                    {part.available ? (
                      <span className="text-xs text-green-500 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        In Stock
                      </span>
                    ) : (
                      <span className="text-xs text-amber-500 font-bold flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                        Awaiting Stock
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onInquirePart(part.name, part.partNumber)}
                    className="w-full bg-white/5 border border-outline text-primary py-2.5 rounded-sm font-label-bold text-label-sm text-center block hover:bg-secondary hover:text-black hover:border-secondary transition-all cursor-pointer font-semibold"
                  >
                    Inquire / Reserve Part
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-surface-container rounded-sm border border-outline">
            <span className="material-symbols-outlined text-[64px] text-on-surface-variant opacity-20 block mb-3">search_off</span>
            <h4 className="font-headline-md text-headline-md text-primary font-bold">No Spare Parts Found</h4>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mx-auto mt-2">
              We might still have this in our off-grid warehouse block in Bangalore! Please drop a quick wholesale enquiry call for spot assistance.
            </p>
            <a href="tel:8088721272" className="mt-4 inline-flex items-center gap-2 bg-secondary text-black px-6 py-2.5 rounded-sm font-label-bold text-label-bold uppercase font-bold">
              <PhoneCall className="w-4 h-4" />
              Call 80887 21272
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
