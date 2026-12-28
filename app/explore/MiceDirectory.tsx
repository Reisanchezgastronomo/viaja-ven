'use client';

import CommercialTerms from '@/components/CommercialTerms';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import CatalogFilter from '@/components/CatalogFilter';
import { foodDestinations, foodNodeName, foodWhatsAppHref } from '@/lib/mock/food-directory';
import { experiences } from '@/lib/mock/experiences';
import { programActivities } from '@/lib/mock/program-directory';
import { activityLink, createMiceRequest, getProgramActivities, miceBuyerTypes, miceDurations, miceEventTypes, miceHref, miceModalities, micePartnerHref, miceRequestText, miceServices, miceTimings, selectMicePrograms, validateMiceRequest, type MiceProgram, type MiceRequest, type MiceSelection, type MiceService } from '@/lib/mock/mice-directory';

const editorial='font-[family-name:var(--font-editorial)] font-normal';
const field='block w-full min-h-11 border border-[#DCD2C8] bg-white px-3 py-2.5 text-sm text-[#30231E] focus-visible:outline-2 focus-visible:outline-primary-dark';
const cta='inline-flex min-h-12 items-center justify-center bg-primary-dark px-5 py-3 text-sm font-semibold text-white hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark';
const textLink='text-sm font-semibold text-primary-dark underline underline-offset-4';
function modalityName(program:MiceProgram){return miceModalities.find(m=>m.id===program.modality)?.label;}
function MicePhoto({program}:{program:MiceProgram}){
  const item=programActivities.find(a=>a.id===program.photo);
  const exp=experiences.find(e=>e.slug===item?.photoExperience);
  const photo=item?.photo, url=photo?.url||exp?.imageUrl;
  if(!url)return null;
  const alt=photo?.alt||exp?.title||'Experiencia de turismo gastronómico';
  return <figure className="m-0">
    <div className="relative aspect-[16/10] overflow-hidden bg-[#E8D5CC]">
      <Image src={url} alt={alt} fill quality={85} sizes="(max-width: 639px) 100vw, 50vw" className="object-cover"/>
    </div>
    <figcaption className="mt-1 text-[11px] leading-relaxed text-text-muted">
      {photo?<>{photo.caption}{photo.source&&<> · <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a> · encuadre adaptado</>}</>:<>Imagen referencial de la experiencia{exp?.imageCredit&&<> · <a href={exp.imageCredit.sourceUrl} target="_blank" rel="noopener noreferrer">{exp.imageCredit.author}</a> · <a href={exp.imageCredit.licenseUrl} target="_blank" rel="noopener noreferrer">{exp.imageCredit.license}</a></>}</>}
    </figcaption>
  </figure>;
}

export default function MiceDirectory(){
  const params=useSearchParams(),router=useRouter();
  const selection:MiceSelection={nodo:params.get('nodo')||undefined,modalidad:params.get('modalidad')||undefined,programa:params.get('programa')||undefined,origen:params.get('origen')||undefined};
  const node=foodDestinations.find(n=>n.id===selection.nodo)?.id||'all';
  const modality=miceModalities.find(m=>m.id===selection.modalidad)?.id||'all';
  const programs=selectMicePrograms({nodo:node,modalidad:modality});
  const program=programs.find(p=>p.id===selection.programa);
  if(program)return <div className="page-enter pt-16">
    <div className="border-b border-line bg-[#F3F0E9]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6">
        <Link href={miceHref({...selection,programa:undefined})} className={textLink}>← Programas MICE</Link>
        <p className="mt-6 mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary-dark">{modalityName(program)} · {program.nodes.map(foodNodeName).join(' / ')}</p>
        <h1 className={editorial+' mb-3 text-4xl text-[#30231E] sm:text-6xl'}>{program.title}</h1>
        <p className="max-w-2xl text-base leading-relaxed text-text-main">{program.summary}</p>
        <p className="mt-4 text-sm text-text-muted">Programa de muestra · sujeto a cotización, capacidad y disponibilidad.</p>
      </div>
    </div>
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-12">
      <div>
        <MicePhoto program={program}/>
        <div className="mt-6 border-b border-line pb-5">
          <p className="text-sm text-text-main"><strong>Formato:</strong> {program.format}</p>
          <p className="mt-2 text-sm text-text-main"><strong>Ideal para:</strong> {program.audience}</p>
        </div>
        <CommercialTerms section="mice" scope="Independiente de VIAJACon"/>
        {program.id==='maestros-cafe-horno'&&<Link href="/programas/maestros-cafe-horno" className={textLink+' mt-4 inline-block'}>Ver el programa también para viajeros particulares ↗</Link>}
        <h2 className={editorial+' mt-7 text-3xl'}>Experiencias que puedes combinar</h2>
        <div className="mt-4 divide-y divide-line">
          {getProgramActivities(program).map(a=><article key={a.id} className="py-5">
            <p className="text-xs font-semibold text-primary-dark">{foodNodeName(a.node)} · {a.type}</p>
            <h3 className={editorial+' mt-2 text-xl'}>{a.id==='zoowa-kaffee'?'Zoowa Kaffee · Merienda de tradición coloniera':a.title}</h3><p className="mt-2 text-sm leading-relaxed text-text-main">{a.id==='zoowa-kaffee'?'La tradición del café de la tarde y los productos del obrador, a cotizar para el grupo. El concurso, reconocimiento y precio común corresponden a la edición VIAJACon, no a este programa.':a.summary}</p>
            {a.id!=='zoowa-kaffee'&&<Link href={activityLink(a.id,program.id)!} className={textLink+' mt-3 inline-block'}>Conocer la experiencia ↗</Link>}
          </article>)}
        </div>
        <div className="mt-6 border-t border-line py-6">
          <h3 className={editorial+' text-2xl'}>Una experiencia con identidad</h3>
          <p className="mt-3 text-sm leading-relaxed text-text-main">Diseño bajo Destinos de Valor y criterios Sello Valor: tradición, excelencia e inmersión. La curaduría y los acuerdos con los prestadores se completan antes de contratar.</p>
        </div>
      </div>
      <MiceRequestForm key={program.id+':'+node+':'+(selection.origen||'')} program={program} node={node} source={selection.origen}/>
    </div>
  </div>;

  return <div className="page-enter pt-16">
    <div className="border-b border-line bg-[#F3F0E9]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary-dark">VIAJA MICE · Turismo de reuniones, incentivos, congresos y exposiciones</p>
        <h1 className={editorial+' mb-3 max-w-4xl text-4xl leading-[1.05] text-[#30231E] sm:text-6xl'}>Experiencias que dan valor a tu <span className="text-[#A52E25]">encuentro.</span></h1>
        <p className="max-w-3xl text-lg leading-relaxed text-text-main">MICE es el turismo de reuniones, viajes de incentivo, congresos y exposiciones. Ofrece a tus grupos el patrimonio y la cultura de Venezuela a través del turismo gastronómico. Programas para hoteles, empresas y organizadores, antes, durante o después de sus eventos, o como experiencias independientes.</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href={miceHref({nodo:node,programa:'programa-a-medida',origen:selection.origen})} className={cta}>Solicitar programa a medida ↗</Link>
          <a href="#programas-mice" className={textLink}>Explorar programas</a>
        </div>
        <p className="mt-4 text-sm text-text-muted">Solicitudes durante todo el año, con o sin una temporada de VIAJACon. Demostrador de programas, sin fechas ni precios confirmados.</p>
      </div>
      <div id="programas-mice" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-7 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:gap-6">
          <CatalogFilter title="Destino" label="Filtrar por destino" value={node} onChange={n=>router.push(miceHref({nodo:n,origen:selection.origen}))} options={[{value:'all',label:'Todos los destinos'},...foodDestinations.map(n=>({value:n.id,label:n.name}))]}/>
          <CatalogFilter title="Modalidad" label="Filtrar por modalidad" value={modality} onChange={m=>router.push(miceHref({nodo:node,modalidad:m,origen:selection.origen}))} options={[{value:'all',label:'Todas'},...miceModalities.map(m=>({value:m.id,label:m.label}))]}/>
        </div>
      </div>
    </div>
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <h2 className={editorial+' mb-6 text-3xl sm:text-4xl'}>Elige el programa para tu grupo</h2>
      {programs.length?<div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {programs.map(p=>{const href=miceHref({...selection,nodo:node,programa:p.id});return <article key={p.id} className="flex min-w-0 flex-col border-b border-line pb-6">
          <MicePhoto program={p}/>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.13em] text-primary-dark">{modalityName(p)} · {p.nodes.map(foodNodeName).join(' / ')}</p>
          <h3 className={editorial+' mt-2 text-2xl leading-tight sm:text-3xl'}><Link href={href}>{p.title}</Link></h3>
          <p className="mt-3 text-sm leading-relaxed text-text-main">{p.summary}</p>
          <p className="mt-3 text-sm text-text-muted">{p.format}</p>
          <Link href={href} className={textLink+' mt-auto self-start pt-5'}>Ver programa y solicitar cotización ↗</Link>
        </article>})}
      </div>:<div className="py-10"><p className="text-text-main">No hay programas de muestra para esta combinación.</p><Link href={miceHref({nodo:node,origen:selection.origen})} className={textLink+' mt-3 inline-block'}>Ver todas las modalidades del destino</Link></div>}
      <section className="mt-12 border-y border-line bg-[#F3F0E9] px-5 py-8 sm:px-8">
        <h2 className={editorial+' text-3xl'}>Un programa, una coordinación.</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div><h3 className="font-semibold text-primary-dark">Descubre</h3><p className="mt-2 text-sm leading-relaxed">Elige experiencias de identidad, gastronomía y cultura del catálogo de VIAJA.</p></div>
          <div><h3 className="font-semibold text-primary-dark">Configura</h3><p className="mt-2 text-sm leading-relaxed">Indica el grupo, fecha, duración y servicios que necesitas.</p></div>
          <div><h3 className="font-semibold text-primary-dark">Solicita una cotización</h3><p className="mt-2 text-sm leading-relaxed">VIAJA coordina la consulta con los prestadores y prepara una propuesta concreta.</p></div>
        </div>
      </section>
      <section className="mt-10 grid gap-7 lg:grid-cols-2">
        <div className="border-t border-line pt-6"><h2 className={editorial+' text-2xl'}>¿Gestionas un hotel, una empresa o un evento?</h2><p className="mt-3 text-sm leading-relaxed text-text-main">Integra programas de turismo gastronómico en tus servicios, sin necesidad de producir tus propias experiencias territoriales. Cotización para tu grupo y condiciones acordadas.</p><Link href={miceHref({nodo:node,programa:'programa-a-medida',origen:selection.origen})} className={textLink+' mt-4 inline-block'}>Diseñar un programa corporativo ↗</Link></div>
        <div className="border-t border-line pt-6"><h2 className={editorial+' text-2xl'}>¿Eres un prestador de experiencias?</h2><p className="mt-3 text-sm leading-relaxed text-text-main">Accede al mercado corporativo a través de programas coordinados en VIAJA. Cada contratación remunerará los servicios acordados; VIAJA intermediará bajo condiciones comerciales convenidas.</p><a href={micePartnerHref} target="_blank" rel="noopener noreferrer" className={textLink+' mt-4 inline-block'}>Conversemos sobre participación ↗</a></div>
      </section>
      <aside className="mt-9 border-t border-line pt-6"><p className="text-sm leading-relaxed text-text-muted"><strong className="text-primary-dark">Destinos de Valor · Sello Valor.</strong> Nuestra especialización: investigar, interpretar y diseñar experiencias patrimoniales con las comunidades. La curaduría de cada prestación debe verificarse antes de la contratación.</p></aside>
    </div>
  </div>;
}

function SelectField({label,value,options,onChange,required=true}:{label:string;value:string;options:readonly string[];onChange:(v:string)=>void;required?:boolean}){
  return <label className="block text-sm font-semibold text-[#30231E]">{label}<select className={field+' mt-1.5'} value={value} onChange={e=>onChange(e.target.value)} required={required}><option value="">Selecciona</option>{options.map(v=><option key={v} value={v}>{v}</option>)}</select></label>;
}
function MiceRequestForm({program,node,source}:{program:MiceProgram;node:string;source?:string}){
  const [request,setRequest]=useState<MiceRequest>(()=>createMiceRequest(program,node));
  const [message,setMessage]=useState(''), [error,setError]=useState(''), [copied,setCopied]=useState('');
  const update=<K extends keyof MiceRequest>(key:K,value:MiceRequest[K])=>{setRequest(r=>({...r,[key]:value}));setMessage('');setError('');setCopied('');};
  const toggle=(s:MiceService)=>update('services',request.services.includes(s)?request.services.filter(v=>v!==s):[...request.services,s]);
  function prepare(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const issue=validateMiceRequest(program,request);setError(issue);setCopied('');setMessage(issue?'':miceRequestText(program,request,source));
  }
  return <section className="order-first self-start border border-line bg-[#FFFCF8] p-5 sm:p-7 lg:order-none" id="solicitud-mice">
    <h2 className={editorial+' text-3xl'}>Solicitar cotización</h2>
    <p className="mt-2 text-sm leading-relaxed text-text-muted">Prepara la solicitud de tu grupo. No se cobra ni confirma una reserva aquí.</p>
    <form onSubmit={prepare} className="mt-6 space-y-4">
      <label className="block text-sm font-semibold">Nombre de la organización<input className={field+' mt-1.5'} required value={request.organization} maxLength={150} onChange={e=>update('organization',e.target.value)} placeholder="Hotel, empresa o institución"/></label>
      <SelectField label="Tipo de organización" value={request.buyer} options={miceBuyerTypes} onChange={v=>update('buyer',v)}/>
      <SelectField label="Tipo de grupo" value={request.eventType} options={miceEventTypes} onChange={v=>update('eventType',v)}/>
      <label className="block text-sm font-semibold">Destino<select className={field+' mt-1.5'} required value={request.destination} onChange={e=>update('destination',e.target.value)}><option value="">Selecciona</option>{program.nodes.map(n=><option key={n} value={n}>{foodNodeName(n)}</option>)}{program.nodes.length>1&&<option value="ambos">Combinar ambos</option>}</select></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block min-w-0 text-sm font-semibold">Fecha preferida (opcional)<input type="date" className={field+' mt-1.5'} value={request.date} onChange={e=>update('date',e.target.value)}/></label>
        <label className="block text-sm font-semibold">Participantes<input type="number" min="1" max="10000" step="1" className={field+' mt-1.5'} required value={request.people} onChange={e=>update('people',e.target.value)} placeholder="Ej. 20"/></label>
      </div>
      <SelectField label="Momento del programa" value={request.timing} options={miceTimings} onChange={v=>update('timing',v)}/>
      <SelectField label="Duración" value={request.duration} options={miceDurations} onChange={v=>update('duration',v)}/>
      <fieldset className="border-t border-line pt-4"><legend className="pr-2 text-sm font-semibold">Servicios requeridos</legend><div className="grid gap-2 sm:grid-cols-2">{miceServices.map(s=><label key={s} className="flex items-start gap-2 text-sm leading-relaxed"><input type="checkbox" checked={request.services.includes(s)} onChange={()=>toggle(s)} className="mt-1 size-4 shrink-0 accent-[#720F22]"/>{s}</label>)}</div></fieldset>
      <label className="block text-sm font-semibold">Objetivos, presupuesto y necesidades especiales (opcional)<textarea rows={3} maxLength={1000} value={request.notes} onChange={e=>update('notes',e.target.value)} className={field+' mt-1.5'} placeholder="Agenda, movilidad, restricciones alimentarias, idioma, presupuesto…"/></label>
      {error&&<p className="text-sm font-semibold text-primary-dark" role="alert">{error}</p>}
      <button type="submit" className={cta+' w-full'}>Preparar solicitud por WhatsApp</button>
    </form>
    {message&&<div className="mt-6 border-t border-line pt-5" aria-live="polite">
      <h3 className="text-lg font-semibold">Tu solicitud está preparada</h3>
      <pre className="mt-3 whitespace-pre-wrap break-words border border-line bg-[#F3F0E9] p-3 font-sans text-sm leading-relaxed text-[#30231E]">{message}</pre>
      <a href={foodWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" className={cta+' mt-4 w-full'}>Abrir WhatsApp ↗</a>
      <button type="button" className={textLink+' mt-4 w-full text-center'} onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied('Solicitud copiada. No enviada.');}catch{setCopied('Puedes seleccionar y copiar el texto de la solicitud.');}}}>Copiar solicitud</button>
      <p className="mt-2 text-xs text-text-muted" role="status">{copied}</p>
    </div>}
    <p className="mt-4 text-xs leading-relaxed text-text-muted">Demostración: disponibilidad, capacidad, logística, precio y condiciones se validarán antes de contratar. Enviar el mensaje es una decisión del usuario.</p>
  </section>;
}
