'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import FiltersBar from '@/components/FiltersBar';
import Button from '@/components/ui/Button';
import { experiences } from '@/lib/mock/experiences';
import {
  foodDestinations, foodProviders, foodOffers, foodHref, foodNodeName, foodOffer,
  foodOfferDefinition, selectedProviders, validateFoodRequest, foodRequestText, foodWhatsAppHref, foodBusinessContactHref,
  type FoodProvider, type ProviderOffer, type FoodRequest, type FoodSelection,
} from '@/lib/mock/food-directory';

// Una nueva sección del explorador actual; el planificador y las experiencias no se duplican.
export default function FoodDirectory() {
  const params = useSearchParams();
  const router = useRouter();
  const selection: FoodSelection = Object.fromEntries(['nodo', 'oferta', 'prestador', 'origen', 'edicion'].map(k => [k, params.get(k) || undefined]));
  const node = foodDestinations.find(n => n.id === selection.nodo)?.id || 'all';
  const activeOffer = foodOffers.find(o => o.id === selection.oferta)?.id || 'all';
  const provider = foodProviders.find(p => p.id === selection.prestador && (node === 'all' || p.node === node));
  const validOffer = provider && foodOffer(provider, activeOffer);
  const selected = selectedProviders({ nodo: node, oferta: activeOffer, edicion: selection.edicion });
  const editionSource = selection.origen === 'viajacon';
  const types = foodOffers.filter(o => (node === 'all' || o.node === null || o.node === node) && (!selection.edicion || foodProviders.some(p => p.offers.some(x => x.edition === selection.edicion && x.id === o.id))));
  const changeNode = (value: string) => router.push(foodHref({ nodo: value, origen: selection.origen }));
  const changeOffer = (value: string) => router.push(foodHref({ ...selection, nodo: node, oferta: value, prestador: undefined }));
  const back = foodHref({ ...selection, prestador: undefined });

  if (provider && selected.some(p => p.id === provider.id)) {
    const options = provider.offers.filter(o => !selection.edicion || o.edition === selection.edicion);
    return <div className="page-enter pt-16">
      <div className="bg-[#F3F0E9] border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
          <Link href={back} className="text-sm font-semibold text-primary-dark underline underline-offset-4">← Dónde comer</Link>
          <p className="mt-6 mb-4 text-xs font-semibold text-primary uppercase tracking-[0.22em]">{foodNodeName(provider.node)} · {provider.kind} · Demostración</p>
          <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">{provider.name}</h1>
          <p className="text-base text-text-main max-w-2xl leading-relaxed">{provider.description}</p>
          <p className="mt-4 text-sm text-text-muted">Establecimiento de muestra; sin adhesión ni disponibilidad confirmadas.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid gap-8 lg:grid-cols-2">
        <div>
          <ProviderPhoto provider={provider}/>
          <h2 className="mt-6 text-2xl font-normal text-[#30231E]">Oferta del establecimiento</h2>
          <div className="mt-4 space-y-3">{options.map(o => {
            const d = foodOfferDefinition(o.id);
            return <Link key={o.id} href={foodHref({...selection, nodo: provider.node, prestador: provider.id, oferta: o.id})} aria-current={validOffer?.id === o.id ? 'page' : undefined} className={`block border p-4 bg-[#FFFCF8] text-[#30231E] ${validOffer?.id === o.id ? 'border-primary-dark' : 'border-line hover:border-primary-dark'}`}>
              <h3 className="font-semibold text-[#720F22]">{d.title}</h3><p className="mt-2 text-sm text-text-main">{o.description}</p><p className="mt-2 text-xs text-text-muted">{d.pricing}</p>
            </Link>
          })}</div>
        </div>
        {validOffer ? <FoodReservation key={provider.id + ':' + validOffer.id} provider={provider} offer={validOffer} source={selection.origen}/> :
          <section className="border-y border-line bg-[#FFFCF8] px-4 py-8 sm:px-6"><h2 className="text-2xl text-[#30231E]">Elige una oferta</h2><p className="mt-3 text-text-muted">Selecciona el menú, merienda o consumo que deseas solicitar. VIAJA coordina la disponibilidad con el establecimiento.</p></section>}
      </div>
    </div>;
  }

  return <div className="page-enter pt-16">
    <div className="bg-[#F3F0E9] border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <p className="text-xs font-semibold text-primary uppercase tracking-[0.22em] mb-4">VIAJA · Establecimientos y gastronomía</p>
        <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">Dónde comer</h1>
        <p className="text-base text-text-main max-w-2xl leading-relaxed">Descubre restaurantes, cafeterías, panaderías y productos de origen. Elige dónde comer y solicita disponibilidad en VIAJA.</p>
        {editionSource && <p className="mt-4 text-sm font-semibold text-primary-dark">Desde VIAJACon Venezuela · temporada de turismo gastronómico en preparación</p>}
        <p className="mt-4 text-sm text-text-muted">Catálogo de muestra: los establecimientos, los precios y las reservas no están confirmados.</p>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-7">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:gap-6">
          <FoodFilter title="Destino" label="Filtrar por destino" value={node} onChange={changeNode} options={[{value:'all',label:'Todos los destinos'},...foodDestinations.map(n=>({value:n.id,label:n.name}))]}/>
          <FoodFilter title="¿Qué te apetece?" label="Filtrar por oferta" value={activeOffer} onChange={changeOffer} options={[{value:'all',label:'Todos'},...types.map(o=>({value:o.id,label:o.title}))]}/>
        </div>
        {selection.edicion && <Link href={foodHref({nodo:node})} className="mt-3 inline-block text-sm text-primary-dark underline">Ver todos los establecimientos del destino en VIAJA</Link>}
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {selected.length ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
        {selected.map(p => <ProviderCard key={p.id} provider={p} selection={selection} activeOffer={activeOffer}/>)}
      </div> : <div className="text-center py-16"><h2 className="text-xl text-[#30231E]">No hay establecimientos para esta selección.</h2><p className="mt-2 text-text-muted">Elige otro destino u oferta.</p><Link href={foodHref()} className="mt-4 inline-block text-sm font-semibold text-primary-dark underline">Ver todos</Link></div>}
      <aside className="mt-12 border-t border-line pt-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="text-lg font-medium text-[#30231E]">¿Tienes un establecimiento?</h2>
          <p className="mt-2 text-sm text-text-muted">Participa en VIAJACon o comercializa tu oferta todo el año en VIAJA.</p>
        </div>
        <a href={foodBusinessContactHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary-dark underline underline-offset-4 sm:mt-0">Comercializa tus propuestas con VIAJA</a>
      </aside>
    </div>
  </div>;
}

function FoodFilter({title, label, value, onChange, options}: {title:string; label:string; value:string; onChange:(value:string)=>void; options:{value:string;label:string}[]}) {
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

function ProviderPhoto({provider}: {provider: FoodProvider}) {
  const exp = experiences.find(e => e.slug === provider.photoExperience);
  if (!exp) return <div className="border border-line bg-[#F3F0E9] px-4 py-6 text-sm text-text-muted">Fotografía del establecimiento pendiente.</div>;
  return <figure className="m-0">
    <div className="relative aspect-[4/3] overflow-hidden bg-[#DED6CD]">
      <Image src={exp.imageUrl} alt={exp.title + ' · imagen referencial del catálogo VIAJA'} fill quality={85} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none"/>
    </div>
    <figcaption className="mt-1 text-xs text-text-muted">Imagen referencial{exp.imageCredit && <> · <a href={exp.imageCredit.sourceUrl} target="_blank" rel="noopener noreferrer">{exp.imageCredit.author}</a> · <a href={exp.imageCredit.licenseUrl} target="_blank" rel="noopener noreferrer">{exp.imageCredit.license}</a></>}</figcaption>
  </figure>;
}

function ProviderCard({provider, selection, activeOffer}: {provider: FoodProvider; selection: FoodSelection; activeOffer: string}) {
  const matching = provider.offers.filter(o => (activeOffer === 'all' || o.id === activeOffer) && (!selection.edicion || o.edition === selection.edicion));
  const href = foodHref({ ...selection, nodo:provider.node, prestador:provider.id, oferta:activeOffer === 'all' ? undefined : activeOffer });
  return <article className="group flex min-w-0 flex-col border-b border-[#DCD2C8] bg-[#FFFCF8] pb-6">
    <ProviderPhoto provider={provider}/>
    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#720F22]">{foodNodeName(provider.node)} · {provider.kind} · Demo</p>
    <h2 className="mt-2 font-[family-name:var(--font-editorial)] text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.14] text-[#30231E]"><Link href={href}>{provider.name}</Link></h2>
    <p className="mt-3 text-sm leading-[1.7] text-[#6D6058]">{provider.description}</p>
    <ul className="mt-4 space-y-1 text-xs text-text-main">{matching.map(o => <li key={o.id}>{foodOfferDefinition(o.id).title}</li>)}</ul>
    <Link href={href} className="mt-auto self-start pt-5 text-sm font-semibold text-[#720F22] underline underline-offset-4">Ver opciones</Link>
  </article>;
}

function FoodReservation({provider, offer, source}: {provider: FoodProvider; offer: ProviderOffer; source?: string}) {
  const [request, setRequest] = useState<FoodRequest>({fecha:'',hora:'',personas:'2',notas:''});
  const [message,setMessage] = useState('');
  const [error,setError] = useState('');
  const [copied,setCopied] = useState('');
  const update = (field: keyof FoodRequest, value: string) => {setRequest(v=>({...v,[field]:value}));setMessage('');setCopied('');setError('');};
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const issue=validateFoodRequest(request);
    setError(issue);setCopied('');setMessage(issue ? '' : foodRequestText(provider,offer,request,source));
  }
  const input="block w-full border border-[#DCD2C8] bg-white p-3 text-[#30231E] focus-visible:outline-primary-dark";
  return <section className="order-first lg:order-none border border-line bg-[#FFFCF8] p-6 sm:p-8 text-[#30231E]">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Solicitud en VIAJA</p>
    <h2 className="text-2xl font-normal text-[#30231E]">{foodOfferDefinition(offer.id).title}</h2>
    <p className="mt-3 text-sm text-text-muted">{foodOfferDefinition(offer.id).pricing}. El prestador deberá confirmar.</p>
    <form className="mt-6 space-y-4" onSubmit={prepare}>
      <label className="block text-sm font-medium">Fecha<input className={input} type="date" value={request.fecha} onChange={e=>update('fecha', e.target.value)} required/></label>
      <label className="block text-sm font-medium">Hora preferida (opcional)<input className={input} type="time" value={request.hora} onChange={e=>update('hora',e.target.value)}/></label>
      <label className="block text-sm font-medium">Personas<input className={input} type="number" min="1" max="200" value={request.personas} onChange={e=>update('personas',e.target.value)} required/></label>
      <label className="block text-sm font-medium">Comentarios (opcional)<textarea className={input} maxLength={300} value={request.notas} onChange={e=>update('notas',e.target.value)}/></label>
      {error && <p role="alert" className="text-sm text-primary-dark">{error}</p>}
      <Button type="submit" fullWidth>Preparar solicitud</Button>
    </form>
    {message && <div className="mt-6">
      <p className="text-sm text-text-muted mb-3">Solicitud de prueba. Puedes revisarla y abrir WhatsApp; no se envía automáticamente.</p>
      <textarea aria-label="Mensaje de WhatsApp" readOnly value={message} rows={10} className="w-full bg-surface p-4 text-sm text-text-main whitespace-pre-wrap mb-4 border border-line"/>
      <a href={foodWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 w-full items-center justify-center bg-primary-dark px-5 py-3 font-medium text-white hover:bg-primary">Abrir WhatsApp</a>
      <Button variant="ghost" size="sm" fullWidth onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied('Mensaje copiado. No enviado.');}catch{setCopied('Selecciona y copia el texto manualmente.');}}}>Copiar mensaje</Button>
      <p className="mt-2 text-xs text-text-muted" role="status">{copied}</p>
    </div>}
    <p className="mt-4 text-xs text-text-muted">Demostración: no verifica disponibilidad, no confirma una reserva y no procesa ningún pago.</p>
  </section>;
}
