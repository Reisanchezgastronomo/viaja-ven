'use client';

import CommercialTerms from '@/components/CommercialTerms';
import Link from 'next/link';
import Image from 'next/image';
import {useRouter,useSearchParams} from 'next/navigation';
import {useState,type FormEvent} from 'react';
import Button from '@/components/ui/Button';
import CatalogFilter from '@/components/CatalogFilter';
import {foodNodeName,foodWhatsAppHref,promotionReference} from '@/lib/mock/food-directory';
import {stayDestinations,stayKinds,stayOffers,stayHref,selectedStays,stayKindName,stayOfferDefinition,validateStayRequest,stayRequestText,stayNights,stayBusinessContactHref,type StaySelection,type StayProvider,type StayOffer,type StayRequest} from '@/lib/mock/stay-directory';

const photos={
  hotel:{url:'https://commons.wikimedia.org/wiki/Special:FilePath/Colonia%20Tovar%2C%20estado%20Aragua%2C%20Venezuela.jpg',alt:'Paisaje y arquitectura tradicional de La Colonia Tovar',source:'https://commons.wikimedia.org/wiki/File:Colonia_Tovar,_estado_Aragua,_Venezuela.jpg',author:'Aldo Sánchez',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
  posada:{url:'https://commons.wikimedia.org/wiki/Special:FilePath/Entrada%20Colonia%20Tovar.jpg',alt:'Entrada de La Colonia Tovar',source:'https://commons.wikimedia.org/wiki/File:Entrada_Colonia_Tovar.jpg',author:'Rjcastillo',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
  cabana:{url:'https://commons.wikimedia.org/wiki/Special:FilePath/Paisajes%2C%20Colonia%20Tovar.JPG',alt:'Paisaje de montaña de La Colonia Tovar',source:'https://commons.wikimedia.org/wiki/File:Paisajes%2C_Colonia_Tovar.JPG',author:'Rasiel Morella',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
  costaPosada:{url:'https://upload.wikimedia.org/wikipedia/commons/0/02/Cacao_Chuao_1.jpg',alt:'Plaza tradicional de Chuao con cacao secándose al sol',source:'https://commons.wikimedia.org/wiki/File:Cacao_Chuao_1.jpg',author:'Bucare2011',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
  costaCabana:{url:'https://upload.wikimedia.org/wikipedia/commons/d/d6/Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',alt:'Cacao en una hacienda de Chuao',source:'https://commons.wikimedia.org/wiki/File:Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',author:'Isamarvda',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
};
function DestinationPhoto({provider}:{provider:StayProvider}){
  const p=provider.node==='colonia'?photos[provider.kind]:provider.kind==='cabana'?photos.costaCabana:photos.costaPosada;
  return <figure className="m-0"><div className="relative aspect-[4/3] overflow-hidden bg-[#DED6CD]"><Image src={p.url} alt={p.alt} fill quality={85} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none"/></div><figcaption className="mt-1 text-xs text-text-muted">Imagen del destino, no del alojamiento · <a href={p.source} target="_blank" rel="noopener noreferrer">{p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a> · encuadre adaptado</figcaption></figure>;
}

export default function StayDirectory(){
  const params=useSearchParams(),router=useRouter();
  const selection:StaySelection=Object.fromEntries(['nodo','tipo','oferta','prestador','origen','edicion','promocion'].map(k=>[k,params.get(k)||undefined]));
  const node=stayDestinations.find(n=>n.id===selection.nodo)?.id||'all';
  const kind=stayKinds.find(k=>k.id===selection.tipo)?.id||'all';
  const offerId=stayOffers.find(o=>o.id===selection.oferta)?.id||'all';
  const selected=selectedStays({nodo:node,tipo:kind,oferta:offerId,edicion:selection.edicion});
  const provider=selected.find(p=>p.id===selection.prestador);
  const availableKinds=stayKinds.filter(k=>selectedStays({nodo:node,tipo:k.id,oferta:offerId,edicion:selection.edicion}).length);
  const availableOffers=stayOffers.filter(o=>selectedStays({nodo:node,tipo:kind,oferta:o.id,edicion:selection.edicion}).length);
  if(provider){
    const options=provider.offers.filter(o=>!selection.edicion||o.edition===selection.edicion);
    const option=options.find(o=>o.id===offerId);
    return <div className="page-enter pt-16">
      <div className="bg-[#F3F0E9] border-b border-line"><div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href={stayHref({...selection,prestador:undefined})} className="text-sm font-semibold text-primary-dark underline underline-offset-4">← Alojamiento</Link>
        <p className="mt-6 mb-4 text-xs font-semibold text-primary uppercase tracking-[0.22em]">{foodNodeName(provider.node)} · {stayKindName(provider.kind)} · Demostración</p>
        <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">{provider.name}</h1>
        <p className="text-base text-text-main max-w-2xl leading-relaxed">{provider.description}</p>
        <p className="mt-4 text-sm text-text-muted">Alojamiento de muestra. Sin adhesión, tarifa ni disponibilidad confirmadas.</p>
      </div></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid gap-8 lg:grid-cols-2">
        <div><DestinationPhoto provider={provider}/><h2 className="mt-6 text-2xl font-normal text-[#30231E]">Elige tu estancia</h2><div className="mt-4 space-y-3">
          {options.map(o=>{const d=stayOfferDefinition(o.id);return <Link key={o.id} href={stayHref({...selection,nodo:provider.node,prestador:provider.id,oferta:o.id})} aria-current={option?.id===o.id?'page':undefined} className={`block border p-4 bg-[#FFFCF8] text-[#30231E] ${option?.id===o.id?'border-primary-dark':'border-line hover:border-primary-dark'}`}><h3 className="font-semibold text-[#720F22]">{d.title}</h3><p className="mt-2 text-sm text-text-main">{d.description}</p><p className="mt-2 text-xs text-text-muted">Tarifa y disponibilidad por confirmar</p></Link>})}
        </div>{selection.edicion&&<Link href={stayHref({nodo:provider.node,prestador:provider.id})} className="mt-4 inline-block text-sm text-primary-dark underline">Ver todas las opciones de este alojamiento</Link>}</div>
        {option?<StayReservation key={provider.id+':'+option.id+':'+(selection.promocion||'')} provider={provider} offer={option} source={selection.origen} promotion={selection.promocion}/>:<section className="border-y border-line bg-[#FFFCF8] px-4 py-8 sm:px-6"><h2 className="text-2xl text-[#30231E]">Selecciona una propuesta</h2><p className="mt-3 text-text-muted">Elige solo alojamiento o una estancia vinculada a VIAJACon. Después indica las fechas y quiénes viajan.</p></section>}
      </div>
    </div>;
  }
  return <div className="page-enter pt-16">
    <div className="bg-[#F3F0E9] border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <p className="text-xs font-semibold text-primary uppercase tracking-[0.22em] mb-4">VIAJA · Estancias y escapadas</p>
        <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">Dónde alojarte</h1>
        <p className="text-base text-text-main max-w-2xl leading-relaxed">Descubre hoteles, posadas y cabañas. Elige dónde quedarte o combina tu estancia con los sabores y experiencias del destino.</p>
        {selection.origen==='viajacon'&&<p className="mt-4 text-sm font-semibold text-primary-dark">Desde VIAJACon Venezuela · temporada de turismo gastronómico en preparación</p>}
        <p className="mt-4 text-sm text-text-muted">Catálogo de muestra: los alojamientos, las tarifas y las reservas no están confirmados.</p>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-7">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:gap-6">
          <CatalogFilter title="Destino" label="Filtrar por destino" value={node} onChange={n=>router.push(stayHref({nodo:n,origen:selection.origen}))} options={[{value:'all',label:'Todos los destinos'},...stayDestinations.map(n=>({value:n.id,label:n.name}))]}/>
          <CatalogFilter title="Tipo de alojamiento" label="Filtrar por alojamiento" value={kind} onChange={k=>router.push(stayHref({...selection,nodo:node,tipo:k,prestador:undefined}))} options={[{value:'all',label:'Todos'},...availableKinds.map(k=>({value:k.id,label:k.label}))]}/>
          <CatalogFilter title="¿Qué buscas?" label="Filtrar por estancia" value={offerId} onChange={o=>router.push(stayHref({...selection,nodo:node,tipo:kind,oferta:o,prestador:undefined}))} options={[{value:'all',label:'Todas'},...availableOffers.map(o=>({value:o.id,label:o.title}))]}/>
        </div>
        {selection.edicion&&<Link href={stayHref({nodo:node})} className="mt-3 inline-block text-sm text-primary-dark underline">Ver todos los alojamientos del destino en VIAJA</Link>}
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {selected.length?<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">{selected.map(p=><StayCard key={p.id} provider={p} selection={selection}/>)}</div>:<div className="text-center py-16"><h2 className="text-xl text-[#30231E]">No hay alojamientos para esta selección.</h2><p className="mt-2 text-text-muted">Prueba otro destino o tipo de alojamiento.</p><Link href={stayHref()} className="mt-4 inline-block text-sm font-semibold text-primary-dark underline">Ver todos</Link></div>}
      <aside className="mt-12 border-t border-line pt-7 sm:flex sm:items-center sm:justify-between sm:gap-6"><div><h2 className="text-lg font-medium text-[#30231E]">¿Tienes un hotel, posada o cabaña?</h2><p className="mt-2 text-sm text-text-muted">Genera nuevas oportunidades de estancia: comercializa tu alojamiento todo el año en VIAJA o crea escapadas y programas de grupo con VIAJACon.</p></div><a href={stayBusinessContactHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary-dark underline underline-offset-4 sm:mt-0">Comercializa tu alojamiento</a></aside>
    </div>
  </div>;
}

function StayCard({provider:p,selection}:{provider:StayProvider;selection:StaySelection}){
  const href=stayHref({...selection,nodo:p.node,prestador:p.id});
  const matching=p.offers.filter(o=>(!selection.oferta||selection.oferta==='all'||o.id===selection.oferta)&&(!selection.edicion||o.edition===selection.edicion));
  return <article className="group flex min-w-0 flex-col border-b border-[#DCD2C8] bg-[#FFFCF8] pb-6">
    <DestinationPhoto provider={p}/>
    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#720F22]">{foodNodeName(p.node)} · {stayKindName(p.kind)} · Demo</p>
    <h2 className="mt-2 font-[family-name:var(--font-editorial)] text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.14] text-[#30231E]"><Link href={href}>{p.name}</Link></h2>
    <p className="mt-3 text-sm leading-[1.7] text-[#6D6058]">{p.description}</p>
    <ul className="mt-4 space-y-1 text-xs text-text-main">{matching.map(o=><li key={o.id}>{stayOfferDefinition(o.id).title}</li>)}</ul>
    <p className="mt-4 text-xs text-text-muted">Tarifas por confirmar</p>
    <Link href={href} className="mt-auto self-start pt-5 text-sm font-semibold text-[#720F22] underline underline-offset-4">Ver opciones</Link>
  </article>;
}

function StayReservation({provider,offer,source,promotion}:{provider:StayProvider;offer:StayOffer;source?:string;promotion?:string}){
  const reference=promotionReference(promotion,provider.node,'alojamiento',offer.id,offer.edition);
  const [r,setR]=useState<StayRequest>({entrada:'',salida:'',huespedes:'2',habitaciones:'1',notas:''});
  const [message,setMessage]=useState(''),[error,setError]=useState(''),[copied,setCopied]=useState('');
  const update=(key:keyof StayRequest,val:string)=>{setR(v=>({...v,[key]:val}));setMessage('');setError('');setCopied('')};
  const input="block w-full min-w-0 border border-[#DCD2C8] bg-white p-3 text-[#30231E] focus-visible:outline-primary-dark";
  const nightCount=r.entrada&&r.salida&&r.salida>r.entrada?stayNights(r):0;
  function prepare(e:FormEvent<HTMLFormElement>){e.preventDefault();const issue=validateStayRequest(r);setError(issue);setCopied('');setMessage(issue?'':stayRequestText(provider,offer,r,source,promotion))}
  return <section className="order-first lg:order-none border border-line bg-[#FFFCF8] p-6 sm:p-8 text-[#30231E]">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Solicitud en VIAJA</p>
    <h2 className="text-2xl font-normal text-[#30231E]">{stayOfferDefinition(offer.id).title}</h2>
    <p className="mt-3 text-sm text-text-muted">{reference&&<>Promoción consultada: {reference}. </>}El prestador deberá confirmar alojamiento, tarifa e inclusiones.</p>
    <CommercialTerms section="alojamiento" scope={offer.edition?'Propuesta de edición':'Consulta durante todo el año'}/>
    <form className="mt-6 space-y-4" onSubmit={prepare}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <label className="block min-w-0 text-sm font-medium">Entrada<input className={input} type="date" value={r.entrada} onChange={e=>update('entrada',e.target.value)} required/></label>
        <label className="block min-w-0 text-sm font-medium">Salida<input className={input} type="date" value={r.salida} onChange={e=>update('salida',e.target.value)} required/></label>
      </div>
      {nightCount>0&&<p className="text-sm text-primary-dark font-medium">{nightCount} {nightCount===1?'noche':'noches'}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block min-w-0 text-sm font-medium">Huéspedes<input className={input} type="number" min="1" max="200" value={r.huespedes} onChange={e=>update('huespedes',e.target.value)} required/></label>
        <label className="block min-w-0 text-sm font-medium">Habitaciones o unidades<input className={input} type="number" min="1" max="200" value={r.habitaciones} onChange={e=>update('habitaciones',e.target.value)} required/></label>
      </div>
      <label className="block text-sm font-medium">Comentarios (opcional)<textarea className={input} maxLength={300} value={r.notas} onChange={e=>update('notas',e.target.value)}/></label>
      {error&&<p role="alert" className="text-sm text-primary-dark">{error}</p>}
      <Button type="submit" fullWidth>Preparar solicitud</Button>
    </form>
    {message&&<div className="mt-6"><p className="text-sm text-text-muted mb-3">Solicitud de prueba. Puedes revisarla y abrir WhatsApp; no se envía automáticamente.</p><textarea aria-label="Mensaje de WhatsApp" readOnly value={message} rows={13} className="w-full bg-surface p-4 text-sm text-text-main whitespace-pre-wrap mb-4 border border-line"/><a href={foodWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 w-full items-center justify-center bg-primary-dark px-5 py-3 font-medium text-white hover:bg-primary">Abrir WhatsApp</a><Button variant="ghost" size="sm" fullWidth onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied('Mensaje copiado. No enviado.')}catch{setCopied('Selecciona y copia el texto manualmente.')}}}>Copiar mensaje</Button><p className="mt-2 text-xs text-text-muted" role="status">{copied}</p></div>}
    <p className="mt-4 text-xs text-text-muted">Demostración: no verifica disponibilidad, no confirma ninguna reserva y no procesa pagos.</p>
  </section>;
}
