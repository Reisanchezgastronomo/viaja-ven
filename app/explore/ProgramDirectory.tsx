'use client';

import {miceHref,micePrograms} from '@/lib/mock/mice-directory';
import CommercialTerms from '@/components/CommercialTerms';
import {zoowaReference} from '@/lib/mock/food-directory';
import Link from 'next/link';
import Image from 'next/image';
import {useSearchParams,useRouter} from 'next/navigation';
import CatalogFilter from '@/components/CatalogFilter';
import CatalogRequest from '@/components/CatalogRequest';
import {experiences} from '@/lib/mock/experiences';
import {routes} from '@/lib/mock/routes';
import {foodNodeName,promotionReference} from '@/lib/mock/food-directory';
import {programDestinations,programKinds,programScope,programHref,selectedActivities,programFoodHref,programRequestText,validateProgramRequest,programBusinessContactHref,type ProgramActivity,type ProgramSelection} from '@/lib/mock/program-directory';

export default function ProgramDirectory(){
  const params=useSearchParams(),router=useRouter();
  const selection:ProgramSelection=Object.fromEntries(['nodo','tipo','actividad','origen','edicion','promocion','programaMice','alcance'].map(k=>[k,params.get(k)||undefined]));
  const node=programDestinations.find(n=>n.id===selection.nodo)?.id||'all';
  const kind=programKinds.find(k=>k.id===selection.tipo)?.id||'all';
  const selected=selectedActivities({nodo:node,tipo:kind,edicion:selection.edicion,alcance:['permanente','edicion'].includes(selection.alcance||'')?selection.alcance:undefined});
  const activity=selected.find(a=>a.id===selection.actividad);
  const availableKinds=programKinds.filter(k=>selectedActivities({nodo:node,tipo:k.id,edicion:selection.edicion,alcance:['permanente','edicion'].includes(selection.alcance||'')?selection.alcance:undefined}).length);
  if(activity){
    const food=programFoodHref(activity,selection.origen);
    const route=routes.find(r=>r.slug===activity.route);
    const reference=promotionReference(selection.promocion,activity.node,'programacion',activity.id,activity.edition);
    return <div className="page-enter pt-16">
      <div className="bg-[#F3F0E9] border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
          <Link href={programHref({...selection,actividad:undefined})} className="text-sm font-semibold text-primary-dark underline underline-offset-4">← Programación</Link>
          {selection.programaMice&&micePrograms.some(p=>p.id===selection.programaMice&&p.activities.includes(activity.id))&&<Link href={miceHref({programa:selection.programaMice})} className="ml-5 text-sm font-semibold text-primary-dark underline underline-offset-4">← Volver al programa MICE</Link>}
          <p className="mt-6 mb-4 text-xs font-semibold text-primary uppercase tracking-[0.22em]">{foodNodeName(activity.node)} · {activity.type}</p>
          <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">{activity.title}</h1>
          <p className="text-base text-text-main max-w-2xl leading-relaxed">{activity.summary}</p>
          {activity.id==='zoowa-kaffee'&&<div className="mt-4 border-l-2 border-primary-dark pl-4"><p className="text-2xl font-semibold text-primary-dark">{zoowaReference.amount} <span className="text-sm font-normal">{zoowaReference.unit}</span></p><p className="mt-1 text-xs text-text-muted">{zoowaReference.status}.</p><p className="mt-2 text-sm text-text-main">{zoowaReference.includes}</p></div>}<p className="mt-4 text-sm text-text-muted">Propuesta de programación · Fecha, sede, cupos y precio por confirmar.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid gap-8 lg:grid-cols-2">
        <div>
          <ProgramPhoto activity={activity}/>
          <h2 className="mt-6 text-2xl font-normal text-[#30231E]">La experiencia</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-text-main">{activity.details.map(d=><li key={d}>{d}</li>)}</ul>
          <CommercialTerms section="programacion" scope={programScope(activity)==='permanente'?'Consulta todo el año':'Actividad de edición'}/>
          {route && <div className="mt-6 border-t border-line pt-5"><p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Explora también</p><Link href={'/rutas/'+route.slug} className="mt-2 block text-sm font-semibold text-primary-dark underline underline-offset-4">{route.title} · Ver recorrido</Link></div>}
        </div>
        {food ? <section className="order-first lg:order-none border border-line bg-[#FFFCF8] p-6 sm:p-8"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Solicitud en VIAJA</p><h2 className="text-2xl text-[#30231E]">Elige dónde disfrutar tu merienda</h2><p className="mt-3 text-sm text-text-muted">Consulta los establecimientos y la propuesta Zoowa Kaffee. Precio común y participantes por confirmar.</p><Link href={food} className="mt-6 flex min-h-12 items-center justify-center bg-primary-dark px-5 py-3 font-medium text-white hover:bg-primary">Ver establecimientos</Link></section> :
        <CatalogRequest key={activity.id+':'+(selection.promocion||'')} title={activity.title} description={(reference?'Promoción consultada: '+reference+'. ':'')+'Consulta la actividad; fecha, cupo, prestador y precio por confirmar.'} dateOptional validate={validateProgramRequest} buildMessage={r=>programRequestText(activity,r,selection.origen,selection.promocion)} note="Programación de muestra: esta solicitud no confirma disponibilidad, una entrada ni una reserva."/>}
      </div>
    </div>;
  }
  return <div className="page-enter pt-16">
    <div className="bg-[#F3F0E9] border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <p className="text-xs font-semibold text-primary uppercase tracking-[0.22em] mb-4">VIAJA · Actividades y acontecimientos turísticos</p>
        <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2"><span className="text-[#A52E25]">Programación</span></h1>
        <p className="text-base text-text-main max-w-2xl leading-relaxed">Descubre talleres, degustaciones, recorridos y encuentros. Consulta actividades durante todo el año y propuestas especiales de VIAJACon.</p>
        <p className="mt-4 text-sm text-text-muted">Programación en preparación: fechas, sedes, cupos y precios aún no confirmados.</p>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-7">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:gap-6">
          <CatalogFilter title="Destino" label="Filtrar por destino" value={node} onChange={n=>router.push(programHref({nodo:n,origen:selection.origen}))} options={[{value:'all',label:'Todos los destinos'},...programDestinations.map(n=>({value:n.id,label:n.name}))]}/>
          <CatalogFilter title="Disponibilidad" label="Filtrar por modalidad" value={['permanente','edicion'].includes(selection.alcance||'')?selection.alcance!:'all'} onChange={v=>router.push(programHref({...selection,alcance:v,tipo:undefined,actividad:undefined}))} options={[{value:'all',label:'Todas'},{value:'permanente',label:'Todo el año'},{value:'edicion',label:'Temporada VIAJACon'}]}/>
          <CatalogFilter title="¿Qué quieres hacer?" label="Filtrar por actividad" value={kind} onChange={k=>router.push(programHref({...selection,tipo:k,nodo:node,actividad:undefined}))} options={[{value:'all',label:'Todas'},...availableKinds.map(k=>({value:k.id,label:k.label}))]}/>
        </div>
        {selection.edicion&&<Link href={programHref({nodo:node})} className="mt-3 inline-block text-sm text-primary-dark underline">Ver toda la programación del destino</Link>}
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {!selection.edicion&&(selection.alcance!=='edicion')&&(kind==='all'||kind==='oficios')&&(node==='all'||node==='colonia')&&<aside className="mb-8 border-y border-line py-5 sm:flex sm:items-center sm:justify-between sm:gap-5"><div><h2 className="font-[family-name:var(--font-editorial)] text-2xl text-[#30231E]">Maestros del café y del horno</h2><p className="mt-1 text-sm text-text-muted">Programa integral de muestra, independiente de la temporada.</p></div><Link href="/programas/maestros-cafe-horno" className="mt-3 inline-block text-sm font-semibold text-primary-dark underline">Ver programa ↗</Link></aside>}
      {selected.length?<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">{selected.map(a=><ProgramCard key={a.id} activity={a} selection={selection}/>)}</div>:<div className="text-center py-16"><h2 className="text-xl text-[#30231E]">No hay actividades para esta selección.</h2><p className="mt-2 text-text-muted">Elige otro destino o tipo de actividad.</p><Link href={programHref()} className="mt-4 inline-block text-sm font-semibold text-primary-dark underline">Ver toda la programación</Link></div>}
      <aside className="mt-12 border-t border-line pt-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div><h2 className="text-lg font-medium text-[#30231E]">¿Organizas una actividad o tienes un oficio que compartir?</h2><p className="mt-2 text-sm text-text-muted">Comercializa tu actividad todo el año en VIAJA o propón un acontecimiento para VIAJACon, bajo condiciones acordadas.</p></div>
        <a href={programBusinessContactHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary-dark underline underline-offset-4 sm:mt-0">Propón tu actividad</a>
      </aside>
    </div>
  </div>;
}
function ProgramCard({activity:a,selection}:{activity:ProgramActivity;selection:ProgramSelection}){
  const path=programHref({...selection,nodo:a.node,actividad:a.id});
  return <article className="group flex min-w-0 flex-col border-b border-[#DCD2C8] bg-[#FFFCF8] pb-6">
    <ProgramPhoto activity={a}/>
    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#720F22]">{foodNodeName(a.node)} · {a.type}</p>
    <h2 className="mt-2 font-[family-name:var(--font-editorial)] text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.14] text-[#30231E]"><Link href={path}>{a.title}</Link></h2>
    <p className="mt-3 text-sm leading-[1.7] text-[#6D6058]">{a.summary}</p>{a.id==='zoowa-kaffee'&&<p className="mt-3 text-sm font-semibold text-primary-dark">{zoowaReference.amount} {zoowaReference.unit}<span className="block text-xs font-normal text-text-muted">{zoowaReference.status}</span></p>}
    <p className="mt-4 text-xs text-text-muted">{programScope(a)==='permanente'?'Consulta todo el año':'Temporada VIAJACon'} · Fecha y precio por confirmar</p>
    <Link href={path} className="mt-auto self-start pt-5 text-sm font-semibold text-[#720F22] underline underline-offset-4">Ver actividad</Link>
  </article>;
}
function ProgramPhoto({activity:a}:{activity:ProgramActivity}){
  const exp=experiences.find(e=>e.slug===a.photoExperience);
  const photo=a.photo;
  const url=photo?.url||exp?.imageUrl;
  if(!url)return <div className="border border-line bg-[#F3F0E9] px-4 py-6 text-sm text-text-muted">Fotografía de la actividad pendiente.</div>;
  return <figure className="m-0"><div className="relative aspect-[4/3] overflow-hidden bg-[#DED6CD]">
    <Image src={url} alt={photo?.alt||exp?.title+' · imagen referencial'} fill quality={85} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none"/>
  </div><figcaption className="mt-1 text-xs text-text-muted">{photo ? <>{photo.caption}{photo.source&&<> · <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a> · encuadre adaptado</>}</> : <>Imagen referencial{a.id==='encuentro-montana-mar'?' · La Colonia Tovar':''}{exp?.imageCredit&&<> · <a href={exp.imageCredit.sourceUrl} target="_blank" rel="noopener noreferrer">{exp.imageCredit.author}</a> · <a href={exp.imageCredit.licenseUrl} target="_blank" rel="noopener noreferrer">{exp.imageCredit.license}</a></>}</>}</figcaption></figure>;
}
