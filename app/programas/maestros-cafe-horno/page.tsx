'use client';
import Link from 'next/link';
import Image from 'next/image';
import {useState} from 'react';
import CommercialTerms from '@/components/CommercialTerms';
import CatalogRequest from '@/components/CatalogRequest';
import {micePrograms,getProgramActivities,miceHref} from '@/lib/mock/mice-directory';
import {programHref,validateProgramRequest} from '@/lib/mock/program-directory';
import {experiences} from '@/lib/mock/experiences';

const program=micePrograms.find(p=>p.id==='maestros-cafe-horno')!;
const activities=getProgramActivities(program);
const photo=experiences.find(e=>e.slug==='cafe-de-montana')!;
export default function IntegratedProgram(){
 const [extras,setExtras]=useState<string[]>([]);
 const opts=['Alojamiento','Transporte territorial o local'];
 return <main className="page-enter bg-[#FFFCF8] pt-16">
 <header className="border-b border-line bg-[#F3F0E9]">
  <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
   <Link href="/explore?seccion=programacion" className="text-sm font-semibold text-primary-dark underline">← Programación VIAJA</Link>
   <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">La Colonia Tovar · Programa integral de muestra</p>
   <h1 className="mt-3 font-[family-name:var(--font-editorial)] text-4xl font-normal text-[#30231E] sm:text-6xl">{program.title}</h1>
   <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-main">{program.summary} Para viajeros particulares y grupos, sin depender de la temporada VIAJACon.</p>
  </div>
 </header>
 <div className="mx-auto grid max-w-7xl gap-9 px-4 py-8 sm:px-6 lg:grid-cols-2">
  <div>
   <figure><div className="relative aspect-[4/3] overflow-hidden bg-[#DED6CD]"><Image src={photo.imageUrl} alt={photo.title+' · imagen referencial'} fill className="object-cover" sizes="(max-width:1023px) 100vw, 50vw"/></div><figcaption className="mt-1 text-xs text-text-muted">Imagen referencial del catálogo VIAJA{photo.imageCredit&&<> · <a href={photo.imageCredit.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.imageCredit.author}</a> · <a href={photo.imageCredit.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.imageCredit.license}</a></>}</figcaption></figure>
   <h2 className="mt-6 font-[family-name:var(--font-editorial)] text-3xl text-[#30231E]">Tres momentos, una experiencia</h2>
   <div className="mt-4 divide-y divide-line">
    {activities.map(a=><article key={a.id} className="py-4"><h3 className="font-semibold text-[#30231E]">{a.id==='zoowa-kaffee'?'Merienda de tradición coloniera':a.title}</h3><p className="mt-2 text-sm leading-relaxed text-text-main">{a.id==='zoowa-kaffee'?'Café y productos de obrador alrededor de una mesa. La merienda forma parte del programa propuesto; no incluye el concurso ni el precio común de edición Zoowa Kaffee.':a.summary}</p>{a.id!=='zoowa-kaffee'&&<Link href={programHref({actividad:a.id,nodo:a.node})} className="mt-2 inline-block text-sm font-semibold text-primary-dark underline">Conocer el oficio ↗</Link>}</article>)}
   </div>
   <CommercialTerms section="integral" scope="Consulta todo el año · sesión o media jornada por diseñar"/>
   <Link href="/rutas/cafe-strudel" className="mt-5 inline-block text-sm font-semibold text-primary-dark underline">Explorar la ruta Café + Bakery ↗</Link>
  </div>
  <div>
   <div className="mb-5 border border-line p-5 sm:p-7"><h2 className="text-xl font-semibold text-[#30231E]">Personaliza tu programa</h2><p className="mt-2 text-sm text-text-muted">Solicita complementos si los necesitas; se cotizan aparte.</p><div className="mt-4 space-y-3">{opts.map(s=><label key={s} className="flex items-center gap-3 text-sm"><input type="checkbox" checked={extras.includes(s)} onChange={()=>setExtras(v=>v.includes(s)?v.filter(x=>x!==s):[...v,s])} className="size-4 accent-[#720F22]"/>{s}</label>)}</div></div>
   <CatalogRequest key={extras.join('|')} title="Solicitar programa" description="Indica fecha y participantes para recibir una cotización. Prestadores y capacidad por confirmar." dateOptional validate={validateProgramRequest} buildMessage={r=>['¡Hola! Quisiera cotizar un programa integral de VIAJA.','Programa: '+program.title,'Destino: Colonia Tovar','Modalidad: independiente de VIAJACon','Incluye: interpretación del café, oficio del horno y merienda de identidad','Complementos: '+(extras.join(', ')||'Ninguno'),'Fecha preferida: '+(r.fecha||'Por definir'),...(r.hora?['Hora: '+r.hora]:[]),'Participantes: '+r.personas,...(r.notas.trim()?['Comentarios: '+r.notas.trim()]:[]),'Solicito disponibilidad, precio desglosado, inclusiones y condiciones. Demostración: no confirma reserva ni pago.'].join('\n')}/>
   <div className="mt-5 border-t border-line pt-5"><h2 className="text-xl font-semibold text-[#30231E]">¿Lo organizas para una empresa, hotel o congreso?</h2><Link href={miceHref({programa:program.id,nodo:'colonia'})} className="mt-3 inline-block text-sm font-semibold text-primary-dark underline">Solicitar programa corporativo MICE ↗</Link></div>
  </div>
 </div>
 </main>;
}
