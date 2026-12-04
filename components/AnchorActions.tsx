'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { anchorMessage, anchorPath, type AnchorProposal } from '@/lib/anchor-proposals';
import { whatsappUrl } from '@/lib/contact';

export function anchorMetric(p: AnchorProposal, event: 'page_view' | 'cta_click') {
 try {
  const params=new URLSearchParams(location.search);
  const channel=(params.get('utm_source')||'directo').replace(/[^a-zA-Z0-9 _.\-]/g,'').slice(0,80)||'directo';
  void fetch('/api/sci/metric',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,
   body:JSON.stringify({eventId:crypto.randomUUID(),event,path:anchorPath(p),channel,campaign:'mvp-ancla-'+p.slug,qa:params.get('sci_qa')==='1'})}).catch(()=>{});
 } catch { /* No impedir el acceso a la propuesta. */ }
}
export function AnchorActions({proposal, position='hero'}:{proposal:AnchorProposal;position?:'hero'|'end'}) {
 const seen=useRef(false);
 useEffect(()=>{
  if(position==='hero'&&!seen.current){seen.current=true;anchorMetric(proposal,'page_view');}
 },[position,proposal]);
 return <div className="flex flex-col sm:flex-row gap-3">
  <a href={whatsappUrl(anchorMessage(proposal))} onClick={()=>anchorMetric(proposal,'cta_click')} target="_blank" rel="noopener noreferrer" className={"rounded-full px-6 py-3.5 text-center text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 "+(position==='hero'?'bg-[#A5472F] text-white hover:bg-[#873A26]':'bg-[#F7F1E7] text-[#A5472F] hover:bg-white')}>Conversemos sobre tu marca</a>
  {position==='hero'?<a href="#ruta" className="rounded-full border border-[#A5472F]/45 px-6 py-3.5 text-center text-sm font-semibold text-[#A5472F] hover:bg-[#A5472F]/5">Ver la ruta demostrativa</a>:<Link href="/#negocio" className="rounded-full border border-white/40 px-6 py-3.5 text-center text-sm font-semibold text-white hover:bg-white/10">Conocer VIAJA</Link>}
 </div>;
}
