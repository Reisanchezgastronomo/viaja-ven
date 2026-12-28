'use client';

import FiltersBar from '@/components/FiltersBar';

export default function CatalogFilter({title, label, value, onChange, options}: {title:string; label:string; value:string; onChange:(value:string)=>void; options:{value:string;label:string}[]}) {
  return <div className="min-w-0">
    <label className="block xl:hidden">
      <span className="block mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">{title}</span>
      <select aria-label={label} value={value} onChange={e=>onChange(e.target.value)} className="block w-full min-h-11 rounded-none border border-line bg-[#FFFCF8] px-3 py-2.5 text-sm text-[#30231E] focus-visible:outline-primary-dark">{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select>
    </label>
    <div className="hidden xl:block">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">{title}</p>
      <FiltersBar activeCategory={value} onCategoryChange={onChange} options={options} label={label} wrap/>
    </div>
  </div>;
}

