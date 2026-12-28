'use client';

import {territoryPhotos} from '@/lib/editorial-media';
import CommercialTerms from '@/components/CommercialTerms';
import Link from 'next/link';
import Image from 'next/image';
import {useRouter,useSearchParams} from 'next/navigation';
import {useState,type FormEvent} from 'react';
import Button from '@/components/ui/Button';
import CatalogFilter from '@/components/CatalogFilter';
import {foodNodeName,foodWhatsAppHref} from '@/lib/mock/food-directory';
import {transportDestinations,transportKinds,transportHref,selectedTransport,transportKindName,transportOrigins,transportArrivals,initialTransportRequest,validateTransportRequest,transportRequestText,transportBusinessContactHref,type TransportRequest,type TransportService,type TransportSelection} from '@/lib/mock/transport-directory';

const photos:Record<string,{url:string;alt:string;author:string;source:string;license:string;licenseUrl:string}>={
 lanchas:territoryPhotos.lanchas,
 entrada:{url:'https://commons.wikimedia.org/wiki/Special:FilePath/Entrada%20Colonia%20Tovar.jpg',alt:'Entrada de La Colonia Tovar',source:'https://commons.wikimedia.org/wiki/File:Entrada_Colonia_Tovar.jpg',author:'Rjcastillo',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
 colonia:{url:'https://commons.wikimedia.org/wiki/Special:FilePath/Colonia%20Tovar%2C%20estado%20Aragua%2C%20Venezuela.jpg',alt:'Paisaje y arquitectura tradicional de La Colonia Tovar',source:'https://commons.wikimedia.org/wiki/File:Colonia_Tovar,_estado_Aragua,_Venezuela.jpg',author:'Aldo Sánchez',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
 montana:{url:'https://commons.wikimedia.org/wiki/Special:FilePath/Paisajes%2C%20Colonia%20Tovar.JPG',alt:'Paisaje de montaña de La Colonia Tovar',source:'https://commons.wikimedia.org/wiki/File:Paisajes%2C_Colonia_Tovar.JPG',author:'Rasiel Morella',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
 chuao:{url:'https://upload.wikimedia.org/wikipedia/commons/0/02/Cacao_Chuao_1.jpg',alt:'Plaza y cacao de Chuao',source:'https://commons.wikimedia.org/wiki/File:Cacao_Chuao_1.jpg',author:'Bucare2011',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
 cacao:{url:'https://upload.wikimedia.org/wikipedia/commons/d/d6/Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',alt:'Cacao en hacienda de Chuao',source:'https://commons.wikimedia.org/wiki/File:Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',author:'Isamarvda',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
};
function TransportPhoto({service:s}:{service:TransportService}){
 const p=photos[s.photo];
 return <figure className="m-0"><div className="relative aspect-[4/3] overflow-hidden bg-[#DED6CD]"><Image src={p.url} alt={p.alt} fill quality={85} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none"/></div><figcaption className="mt-1 text-xs text-text-muted">{s.kind==='maritimo'?'Movilidad marítima de referencia en Choroní; no es el operador ni la ruta confirmada':'Imagen del territorio, no del prestador ni del trayecto'} · <a href={p.source} target="_blank" rel="noopener noreferrer">{p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a> · encuadre adaptado</figcaption></figure>;
}
export default function TransportDirectory(){
 const params=useSearchParams(),router=useRouter();
 const selection:TransportSelection=Object.fromEntries(['nodo','tipo','servicio','origen','edicion'].map(k=>[k,params.get(k)||undefined]));
 const node=transportDestinations.find(n=>n.id===selection.nodo)?.id||'all';
 const kind=transportKinds.find(k=>k.id===selection.tipo)?.id||'all';
 const selected=selectedTransport({nodo:node,tipo:kind,edicion:selection.edicion});
 const service=selected.find(s=>s.id===selection.servicio);
 const availableKinds=transportKinds.filter(k=>selectedTransport({nodo:node,tipo:k.id,edicion:selection.edicion}).length);
 if(service)return <div className="page-enter pt-16">
  <div className="bg-[#F3F0E9] border-b border-line"><div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
   <Link href={transportHref({...selection,servicio:undefined})} className="text-sm font-semibold text-primary-dark underline underline-offset-4">← Transporte</Link>
   <p className="mt-6 mb-4 text-xs font-semibold text-primary uppercase tracking-[0.22em]">{foodNodeName(service.node)} · {transportKindName(service.kind)} · Demostración</p>
   <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">{service.title}</h1>
   <p className="text-base text-text-main max-w-2xl leading-relaxed">{service.summary}</p>
   <p className="mt-4 text-sm text-text-muted">{service.provider} · Trayecto, tarifa y disponibilidad por confirmar.</p>
  </div></div>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid gap-8 lg:grid-cols-2">
   <div><TransportPhoto service={service}/><h2 className="mt-6 text-2xl font-normal text-[#30231E]">Cómo funciona</h2><ul className="mt-4 space-y-3 text-sm leading-relaxed text-text-main">{service.details.map(d=><li key={d}>{d}</li>)}</ul>
   {service.kind==='maritimo'&&<Link href="/explore?seccion=programacion&nodo=costa&actividad=encuentro-montana-mar" className="mt-6 inline-block text-sm font-semibold text-primary-dark underline underline-offset-4">Conoce el corredor Montaña, Cacao y Mar · Programación</Link>}</div>
   <TransportReservation key={service.id} service={service} source={selection.origen} edition={selection.edicion}/>
  </div>
 </div>;
 return <div className="page-enter pt-16">
  <div className="bg-[#F3F0E9] border-b border-line">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
    <p className="text-xs font-semibold text-primary uppercase tracking-[0.22em] mb-4">VIAJA · Movilidad y conexiones</p>
    <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">Cómo llegar y <span className="text-[#245886]">moverte</span></h1>
    <p className="text-base text-text-main max-w-2xl leading-relaxed">Solicita transporte hacia tu destino y desplázate entre alojamientos, restaurantes y experiencias. Elige la opción que necesitas y consulta disponibilidad en VIAJA.</p>
    {selection.origen==='viajacon'&&<p className="mt-4 text-sm font-semibold text-primary-dark">Desde VIAJACon Venezuela · temporada de turismo gastronómico en preparación</p>}
    <p className="mt-4 text-sm text-text-muted">Servicios de muestra: trayectos, prestadores, tarifas y reservas no confirmados.</p>
   </div>
   <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-7">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:gap-6">
     <CatalogFilter title="Destino" label="Filtrar por destino" value={node} onChange={n=>router.push(transportHref({nodo:n,origen:selection.origen}))} options={[{value:'all',label:'Todos los destinos'},...transportDestinations.map(n=>({value:n.id,label:n.name}))]}/>
     <CatalogFilter title="Tipo de movilidad" label="Filtrar por transporte" value={kind} onChange={k=>router.push(transportHref({...selection,nodo:node,tipo:k,servicio:undefined}))} options={[{value:'all',label:'Todos'},...availableKinds.map(k=>({value:k.id,label:k.label}))]}/>
    </div>
    {selection.edicion&&<Link href={transportHref({nodo:node})} className="mt-3 inline-block text-sm text-primary-dark underline">Ver toda la movilidad del destino en VIAJA</Link>}
   </div>
  </div>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
   {selected.length?<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">{selected.map(s=><TransportCard key={s.id} service={s} selection={selection}/>)}</div>:<div className="text-center py-16"><h2 className="text-xl text-[#30231E]">No hay servicios para esta selección.</h2><p className="mt-2 text-text-muted">Prueba otro destino o tipo de movilidad.</p><Link href={transportHref()} className="mt-4 inline-block text-sm font-semibold text-primary-dark underline">Ver todos</Link></div>}
   <aside className="mt-12 border-t border-line pt-7 sm:flex sm:items-center sm:justify-between sm:gap-6"><div><h2 className="text-lg font-medium text-[#30231E]">¿Ofreces servicios de transporte o movilidad local?</h2><p className="mt-2 text-sm text-text-muted">Comercializa tus traslados y recorridos todo el año en VIAJA o presenta tu servicio para VIAJACon.</p></div><a href={transportBusinessContactHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary-dark underline underline-offset-4 sm:mt-0">Comercializa tu transporte</a></aside>
  </div>
 </div>;
}
function TransportCard({service:s,selection}:{service:TransportService;selection:TransportSelection}){
 const href=transportHref({...selection,nodo:s.node,servicio:s.id});
 return <article className="group flex min-w-0 flex-col border-b border-[#DCD2C8] bg-[#FFFCF8] pb-6">
  <TransportPhoto service={s}/>
  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#720F22]">{foodNodeName(s.node)} · {transportKindName(s.kind)}</p>
  <h2 className="mt-2 font-[family-name:var(--font-editorial)] text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.14] text-[#30231E]"><Link href={href}>{s.title}</Link></h2>
  <p className="mt-3 text-sm leading-[1.7] text-[#6D6058]">{s.summary}</p>
  <p className="mt-4 text-xs text-text-muted">{s.provider} · Tarifa por confirmar</p>
  <Link href={href} className="mt-auto self-start pt-5 text-sm font-semibold text-[#720F22] underline underline-offset-4">Ver servicio</Link>
 </article>;
}
function TransportReservation({service:s,source,edition}:{service:TransportService;source?:string;edition?:string}){
 const [r,setR]=useState<TransportRequest>(()=>initialTransportRequest(s));
 const [message,setMessage]=useState(''),[error,setError]=useState(''),[copied,setCopied]=useState('');
 const update=<K extends keyof TransportRequest>(key:K,val:TransportRequest[K])=>{setR(v=>({...v,[key]:val}));setMessage('');setError('');setCopied('')};
 const input="block w-full min-w-0 border border-[#DCD2C8] bg-white p-3 text-[#30231E] focus-visible:outline-primary-dark";
 const origins=transportOrigins(s),arrivals=transportArrivals(s),mule=s.kind==='mulas';
 function prepare(e:FormEvent<HTMLFormElement>){e.preventDefault();const issue=validateTransportRequest(s,r);setError(issue);setCopied('');setMessage(issue?'':transportRequestText(s,r,source,edition))}
 return <section className="order-first lg:order-none border border-line bg-[#FFFCF8] p-6 sm:p-8 text-[#30231E]">
  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Solicitud en VIAJA</p>
  <h2 className="text-2xl font-normal text-[#30231E]">Consulta {mule?'el recorrido':'tu traslado'}</h2>
  <p className="mt-3 text-sm text-text-muted">El prestador deberá confirmar la viabilidad, las condiciones y el precio.</p>
  <CommercialTerms section="transporte" unit={mule?'Por recorrido o pasajero':undefined}/>
  <form className="mt-6 space-y-4" onSubmit={prepare}>
   <label className="block text-sm font-medium">{mule?'Punto de encuentro':'Punto de salida'}{origins.length?<select aria-label="Punto de salida" className={input} value={r.salida} onChange={e=>update('salida',e.target.value)} required><option value="">Selecciona el punto de salida</option>{origins.map(x=><option key={x}>{x}</option>)}</select>:<input className={input} value={r.salida} onChange={e=>update('salida',e.target.value)} placeholder={mule?'Lugar de encuentro por acordar':'Ej. alojamiento o establecimiento'} maxLength={150} required/>}</label>
   <label className="block text-sm font-medium">{mule?'Recorrido de interés (opcional)':'Punto de llegada'}{arrivals.length?<select aria-label="Punto de llegada" className={input} value={r.llegada} onChange={e=>update('llegada',e.target.value)} required><option value="">Selecciona el punto de llegada</option>{arrivals.map(x=><option key={x}>{x}</option>)}</select>:<input className={input} value={r.llegada} onChange={e=>update('llegada',e.target.value)} maxLength={150} placeholder={mule?'Recorrido por acordar':'Ej. restaurante, posada o experiencia'} required={!mule}/>}</label>
   {!mule&&<label className="block text-sm font-medium">Modalidad<select aria-label="Modalidad" className={input} value={r.modalidad} onChange={e=>update('modalidad',e.target.value as TransportRequest['modalidad'])}><option value="ida">Solo ida</option><option value="ida-vuelta">Ida y vuelta</option></select></label>}
   <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
    <label className="block min-w-0 text-sm font-medium">Fecha{r.modalidad==='ida-vuelta'?' de ida':''}<input className={input} type="date" value={r.fecha} onChange={e=>update('fecha',e.target.value)} required/></label>
    <label className="block min-w-0 text-sm font-medium">Hora preferida (opcional)<input className={input} type="time" value={r.hora} onChange={e=>update('hora',e.target.value)}/></label>
   </div>
   {r.modalidad==='ida-vuelta'&&<label className="block text-sm font-medium">Fecha de regreso<input className={input} type="date" value={r.regreso} onChange={e=>update('regreso',e.target.value)} required/></label>}
   <label className="block text-sm font-medium">Personas<input className={input} type="number" min="1" max="200" value={r.personas} onChange={e=>update('personas',e.target.value)} required/></label>
   <label className="block text-sm font-medium">Comentarios (opcional)<textarea className={input} maxLength={300} value={r.notas} onChange={e=>update('notas',e.target.value)} placeholder={mule?'Preferencias o necesidades del grupo':'Equipaje, punto exacto, necesidades especiales'}/></label>
   {error&&<p role="alert" className="text-sm text-primary-dark">{error}</p>}<Button type="submit" fullWidth>Preparar solicitud</Button>
  </form>
  {message&&<div className="mt-6"><p className="text-sm text-text-muted mb-3">Solicitud de prueba. Puedes revisarla y abrir WhatsApp; no se envía automáticamente.</p><textarea aria-label="Mensaje de WhatsApp" readOnly value={message} rows={13} className="w-full bg-surface p-4 text-sm text-text-main whitespace-pre-wrap mb-4 border border-line"/><a href={foodWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 w-full items-center justify-center bg-primary-dark px-5 py-3 font-medium text-white hover:bg-primary">Abrir WhatsApp</a><Button variant="ghost" size="sm" fullWidth onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied('Mensaje copiado. No enviado.')}catch{setCopied('Selecciona y copia el texto manualmente.')}}}>Copiar mensaje</Button><p className="mt-2 text-xs text-text-muted" role="status">{copied}</p></div>}
  <p className="mt-4 text-xs text-text-muted">Demostración: no verifica disponibilidad, no confirma una reserva y no procesa pagos.</p>
 </section>;
}
