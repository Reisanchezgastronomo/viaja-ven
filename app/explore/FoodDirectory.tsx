'use client';

import {zoowaArt, territoryPhotos} from '@/lib/editorial-media';
import CommercialTerms from '@/components/CommercialTerms';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import CatalogFilter from '@/components/CatalogFilter';
import CatalogRequest from '@/components/CatalogRequest';
import { experiences } from '@/lib/mock/experiences';
import {
  foodDestinations, foodProviders, foodOffers, foodHref, foodNodeName, foodOffer,
  foodOfferDefinition, zoowaReference, promotionReference, selectedProviders, validateFoodRequest, foodRequestText, foodBusinessContactHref,
  type FoodProvider, type ProviderOffer, type FoodSelection,
} from '@/lib/mock/food-directory';

// Una nueva sección del explorador actual; el planificador y las experiencias no se duplican.
export default function FoodDirectory() {
  const params = useSearchParams();
  const router = useRouter();
  const selection: FoodSelection = Object.fromEntries(['nodo', 'oferta', 'prestador', 'origen', 'edicion', 'promocion'].map(k => [k, params.get(k) || undefined]));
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
          <ProviderPhoto provider={provider} offer={validOffer?.id}/>
          <h2 className="mt-6 text-2xl font-normal text-[#30231E]">Oferta del establecimiento</h2>
          <div className="mt-4 space-y-3">{options.map(o => {
            const d = foodOfferDefinition(o.id);
            return <Link key={o.id} href={foodHref({...selection, nodo: provider.node, prestador: provider.id, oferta: o.id})} aria-current={validOffer?.id === o.id ? 'page' : undefined} className={`block border p-4 bg-[#FFFCF8] text-[#30231E] ${validOffer?.id === o.id ? 'border-primary-dark' : 'border-line hover:border-primary-dark'}`}>
              <h3 className="font-semibold text-[#720F22]">{d.title}</h3><p className="mt-2 text-sm text-text-main">{o.description}</p><p className="mt-2 text-xs text-text-muted">{d.pricing}</p>{o.id==='zoowa-kaffee'&&<ZoowaPrice/>}
            </Link>
          })}</div>
          <CommercialTerms section="comer" includes={validOffer?.id==='zoowa-kaffee'?zoowaReference.includes:validOffer?.description} unit={validOffer?.id==='zoowa-kaffee'?'Por persona':validOffer?.id==='consumo'?'Según carta o producto':undefined} scope={validOffer?.edition?'Propuesta de edición':'Consulta durante todo el año'}/>
        </div>
        {validOffer ? <FoodReservation key={provider.id + ':' + validOffer.id + ':' + (selection.promocion||'')} provider={provider} offer={validOffer} source={selection.origen} promotion={selection.promocion}/> :
          <section className="border-y border-line bg-[#FFFCF8] px-4 py-8 sm:px-6"><h2 className="text-2xl text-[#30231E]">Elige una oferta</h2><p className="mt-3 text-text-muted">Selecciona el menú, merienda o consumo que deseas solicitar. VIAJA coordina la disponibilidad con el establecimiento.</p></section>}
      </div>
    </div>;
  }

  return <div className="page-enter pt-16">
    <div className="bg-[#F3F0E9] border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <p className="text-xs font-semibold text-primary uppercase tracking-[0.22em] mb-4">VIAJA · Establecimientos y gastronomía</p>
        <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">Dónde <span className="text-[#A52E25]">comer</span></h1>
        <p className="text-base text-text-main max-w-2xl leading-relaxed">Descubre restaurantes, cafeterías, panaderías y productos de origen. Menús y Zoowa Kaffee a precio fijo por acordar durante VIAJACon; consulta también la oferta habitual todo el año. Elige y solicita una cotización en VIAJA.</p>
        {editionSource && <p className="mt-4 text-sm font-semibold text-primary-dark">Desde VIAJACon Venezuela · temporada de turismo gastronómico en preparación</p>}
        <p className="mt-4 text-sm text-text-muted">Catálogo de muestra: los establecimientos, los precios y las reservas no están confirmados.</p>
        {(node==='all'||node==='colonia')&&(activeOffer==='all'||activeOffer==='zoowa-kaffee')&&types.some(o=>o.id==='zoowa-kaffee')&&<div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-l-2 border-primary-dark pl-4"><div><p className="font-semibold text-primary-dark">Zoowa Kaffee · Una merienda, un precio común propuesto</p><ZoowaPrice/></div><Link href={foodHref({...selection,nodo:'colonia',oferta:'zoowa-kaffee',prestador:undefined})} className="text-sm font-semibold text-primary-dark underline underline-offset-4">Ver establecimientos ↗</Link></div>}
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-7">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:gap-6">
          <CatalogFilter title="Destino" label="Filtrar por destino" value={node} onChange={changeNode} options={[{value:'all',label:'Todos los destinos'},...foodDestinations.map(n=>({value:n.id,label:n.name}))]}/>
          <CatalogFilter title="¿Qué te apetece?" label="Filtrar por oferta" value={activeOffer} onChange={changeOffer} options={[{value:'all',label:'Todos'},...types.map(o=>({value:o.id,label:o.title}))]}/>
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

function ZoowaPrice(){return <div className="mt-2"><p className="font-semibold text-primary-dark tabular-nums">{zoowaReference.amount} <span className="text-xs font-normal">{zoowaReference.unit}</span></p><p className="mt-1 text-xs leading-relaxed text-text-muted">{zoowaReference.status}.</p></div>}

function ProviderPhoto({provider,offer}: {provider: FoodProvider; offer?:string}) {
  if(offer==='zoowa-kaffee')return <figure className="m-0"><div className="relative aspect-[4/3] overflow-hidden bg-[#DED6CD]"><Image src={zoowaArt.url} alt={zoowaArt.alt} fill quality={85} sizes="(max-width:639px) 100vw,33vw" className="object-cover"/></div><figcaption className="mt-1 text-xs text-text-muted">{zoowaArt.caption}</figcaption></figure>;
  const exp = experiences.find(e => e.slug === provider.photoExperience);
  if (!exp && provider.node==='costa') {const p=territoryPhotos.cocinaLitoral;return <figure className="m-0"><div className="relative aspect-[4/3] overflow-hidden"><Image src={p.url} alt={p.alt} fill quality={85} sizes="(max-width:639px) 100vw,33vw" className="object-cover"/></div><figcaption className="mt-1 text-xs text-text-muted">{p.caption} · <a href={p.source} target="_blank" rel="noopener noreferrer">{p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a></figcaption></figure>}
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
    <ProviderPhoto provider={provider} offer={activeOffer}/>
    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#720F22]">{foodNodeName(provider.node)} · {provider.kind} · Demo</p>
    <h2 className="mt-2 font-[family-name:var(--font-editorial)] text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.14] text-[#30231E]"><Link href={href}>{provider.name}</Link></h2>
    <p className="mt-3 text-sm leading-[1.7] text-[#6D6058]">{provider.description}</p>
    <ul className="mt-4 space-y-1 text-xs text-text-main">{matching.map(o => <li key={o.id}>{foodOfferDefinition(o.id).title}</li>)}</ul>
    {matching.some(o=>o.id==='zoowa-kaffee')&&<ZoowaPrice/>}<Link href={href} className="mt-auto self-start pt-5 text-sm font-semibold text-[#720F22] underline underline-offset-4">Ver opciones</Link>
  </article>;
}

function FoodReservation({provider, offer, source, promotion}: {provider: FoodProvider; offer: ProviderOffer; source?: string; promotion?:string}) {
  const reference=promotionReference(promotion,provider.node,'comer',offer.id,offer.edition);
  return <CatalogRequest title={foodOfferDefinition(offer.id).title} description={(reference ? 'Promoción consultada: '+reference+'. ' : '')+(offer.id==='zoowa-kaffee'?zoowaReference.amount+' '+zoowaReference.unit+' · '+zoowaReference.status+'. '+zoowaReference.includes:foodOfferDefinition(offer.id).pricing) + '. El prestador deberá confirmar.'} validate={validateFoodRequest} buildMessage={request=>foodRequestText(provider,offer,request,source,promotion)}/>;
}
