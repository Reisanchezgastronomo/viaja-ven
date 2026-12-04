import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAnchorProposal, anchorPath } from '@/lib/anchor-proposals';
import { siteOrigin } from '@/lib/site-origin';
import { AnchorActions } from '@/components/AnchorActions';

type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const p=getAnchorProposal((await params).slug);
 if(!p)return {robots:{index:false,follow:false}};
 const url=siteOrigin()+anchorPath(p);
 const title='VIAJA con '+p.company+' | Propuesta de empresa ancla';
 const description=p.headline+' '+p.promise;
 const image=siteOrigin()+'/api/og/ancla/'+p.slug+'?v=3';
 return {title,description,robots:{index:false,follow:false},alternates:{canonical:url},
  openGraph:{title,description,url,siteName:'Venezuela Auténtica',locale:'es_VE',type:'website',images:[{url:image,width:1200,height:630,type:'image/png',alt:title}]},
  twitter:{card:'summary_large_image',title,description,images:[image]}};
}
export default async function AnchorPage({params}:Props){
 const p=getAnchorProposal((await params).slug);
 if(!p)notFound();
 return <article className="pt-14 bg-[#F6F1E7] text-[#18372F]">
  <section className="relative overflow-hidden bg-[#F7F1E7] border-b border-[#D5C9B7] px-5 py-12 sm:px-10 lg:py-20 text-[#26372F]">
   <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_.85fr] items-center gap-8">
    <div>
     <p className="text-[11px] sm:text-xs font-semibold tracking-[.22em] text-[#A5472F] uppercase">Venezuela Auténtica · Nodo turístico {p.node}</p>
     <p className="mt-6 text-sm font-semibold text-[#A5472F]">Propuesta de empresa ancla · MVP 0.0</p>
     <h1 className="mt-2 !text-[#26372F] font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold leading-[1.07]">VIAJA con <span className="block text-[#A5472F]">{p.company}</span></h1>
     {p.logo&&<Image src={p.logo} width={160} height={72} alt={'Logotipo de '+p.company} className="mt-3 object-contain"/>}
     <p className="mt-6 text-xl sm:text-2xl font-semibold leading-snug">{p.headline}</p>
     <p className="mt-3 max-w-xl leading-relaxed text-[#625D54] text-sm sm:text-base">{p.promise}</p>
     <div className="mt-7"><AnchorActions proposal={p}/></div>
     <p className="mt-4 text-xs leading-relaxed text-[#625D54]">Demostración independiente para explorar una posible colaboración; no existe una alianza ni una ruta operativa confirmada.</p>
    </div>
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#D5C9B7] shadow-sm">
     <Image src={p.artwork} alt="Fotografía ilustrativa de charcutería; no representa productos oficiales de la empresa" fill priority sizes="(max-width: 768px) 90vw, 42vw" className="object-cover"/>
    </div>
   </div>
  </section>
  <section className="mx-auto max-w-6xl px-5 sm:px-10 py-12 lg:py-16">
   <p className="text-xs font-bold tracking-widest uppercase text-[#85642F]">La oportunidad</p>
   <h2 className="mt-2 !text-[#16352F] font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">De la identidad al negocio.</h2>
   <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed">{p.context} Queremos explorar una forma de ampliar su valor mediante el turismo gastronómico.</p>
   <div className="mt-8 grid md:grid-cols-3 gap-3">{p.benefits.map((b,i)=><div key={b.title} className="border border-[#D9CBAE] bg-white/70 rounded-2xl p-5"><p className="font-[family-name:var(--font-display)] text-2xl text-[#85642F]">0{i+1}</p><h3 className="mt-3 !text-[#16352F] font-bold text-lg">{b.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#42564C]">{b.detail}</p></div>)}</div>
  </section>
  <section id="ruta" className="scroll-mt-20 bg-white border-y border-[#E6DCC8] px-5 sm:px-10 py-12 lg:py-16">
   <div className="max-w-6xl mx-auto">
    <p className="text-xs font-bold tracking-widest uppercase text-[#85642F]">Una ruta para visualizar el modelo · {p.segment}</p>
    <h2 className="mt-2 !text-[#16352F] font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">{p.routeTitle}</h2>
    <p className="mt-3 text-sm max-w-2xl">Tu empresa abre y cierra la experiencia. Los actores complementarios se seleccionan según la identidad, calidad, capacidad y economía del nodo turístico.</p>
    <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
     {p.stops.map((s,i)=><li key={s.title} className={'rounded-2xl border p-5 '+(i===0||i===p.stops.length-1?'border-[#BFA16B] bg-[#F6F1E7]':'border-[#E6DCC8] bg-white')}>
      <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-[#16352F] text-white text-sm font-bold">{i+1}</span>
      <h3 className="mt-3 !text-[#16352F] font-bold text-base">{s.title}</h3><p className="mt-2 text-sm leading-relaxed">{s.detail}</p>
     </li>)}
    </ol>
    <p className="mt-4 text-xs text-[#42564C]">Recorrido ficticio para negociación: lugares, tiempos, acceso y condiciones de servicio aún por definir. No hay reserva ni precio disponible.</p>
    <Link href={'/plan?ancla='+p.slug} className="inline-flex mt-6 rounded-full bg-[#16352F] px-6 py-3.5 font-semibold text-white hover:bg-[#23483D]">Probar esta ruta en el planificador →</Link>
   </div>
  </section>
  <section className="max-w-6xl mx-auto px-5 sm:px-10 py-12 lg:py-16">
   <p className="text-xs font-bold tracking-widest uppercase text-[#85642F]">La economía del modelo</p>
   <h2 className="mt-2 !text-[#16352F] font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">Cómo podemos generar ingresos.</h2>
   <div className="grid md:grid-cols-2 gap-4 mt-6">
    <div className="rounded-2xl bg-[#EFE2CF] text-[#26372F] border border-[#D5C9B7] p-6"><h3 className="!text-[#A5472F] font-bold text-xl">Para {p.company}</h3><p className="mt-3 leading-relaxed text-sm">Ventas propias vinculadas a la ruta, nuevas ocasiones de consumo, posicionamiento nacional y activos de marketing basados en la identidad de la marca.</p><div className="mt-5 border-t border-[#D5C9B7] pt-4 text-sm">Visitantes × compra neta = ventas propias potenciales.<p className="mt-2 text-[#625D54] text-xs">Evaluamos la contribución incremental, no sólo la facturación: coste, sustitución y capacidad real.</p></div></div>
    <div className="rounded-2xl border border-[#D9CBAE] bg-white p-6"><h3 className="!text-[#16352F] font-bold text-xl">Para Venezuela Auténtica</h3><p className="mt-3 leading-relaxed text-sm">Implantación financiada del proyecto, dirección y gestión, marketing de identidad y, cuando se acuerde, margen u honorario por experiencias efectivamente prestadas.</p><div className="mt-5 border-t border-[#E6DCC8] pt-4 text-sm">Un acuerdo empresarial por etapas.<p className="mt-2 text-[#42564C] text-xs">Sin cesión automática de plataforma o metodología. Inversión, alcance, condiciones y economía se definen en la negociación.</p></div></div>
   </div>
  </section>
  <section className="bg-[#A5472F] px-5 py-10 sm:px-10 text-white">
   <div className="max-w-6xl mx-auto"><p className="text-xs font-bold tracking-widest uppercase text-[#F7E5CB]">Una conversación, no una obligación</p><h2 className="mt-2 !text-white font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">¿Qué podríamos construir juntos?</h2><p className="mt-3 max-w-2xl text-white/80 text-sm leading-relaxed">Exploremos el potencial de tu marca, el problema que vale la pena resolver y las condiciones para una implantación rentable. Sin formularios obligatorios ni compromisos previos.</p><div className="mt-6"><AnchorActions proposal={p} position="end"/></div></div>
  </section>
  <section className="max-w-6xl mx-auto px-5 sm:px-10 py-8 text-xs leading-relaxed text-[#42564C]">
   <p>Venezuela Auténtica · VIAJA · Dirección Ejecutiva · INTEGRA · Sello Valor (metodología en desarrollo) · SCI. Referentes sectoriales: ONU Turismo, Basque Culinary Center y World Food Travel Association, sin afiliación ni aval institucional.</p>
   <p className="mt-2">La información de identidad se basa en el sitio de la empresa: <a className="underline" href={p.source.url} target="_blank" rel="noopener noreferrer">{p.source.label}</a> · <a className="underline" href={p.website} target="_blank" rel="noopener noreferrer">Productos</a>. Fotografía real de referencia, no corresponde a productos ni instalaciones documentados de la empresa. <a className="underline" href="/images/identidad/creditos.html">Créditos fotográficos</a>. La marca citada pertenece a sus titulares.</p>
  </section>
 </article>;
}
